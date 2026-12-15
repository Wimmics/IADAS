document.addEventListener('DOMContentLoaded', function() {

    const uploadedFiles = {
        sport: null,
        class: null,
        data: null
    };

    let lastValidatedCount = null;

    const sportUpload = document.getElementById('sportUpload');
    const classUpload = document.getElementById('classUpload');
    const dataUpload = document.getElementById('dataUpload');
    const rebuildBtn = document.getElementById('rebuildBtn');
    const cancelBtn = document.getElementById('cancelBtn');
    const confirmRebuildBtn = document.getElementById('confirmRebuildBtn');
    const backToUploadBtn = document.getElementById('backToUploadBtn');
    const validationSection = document.getElementById('validationSection');
    const progressSection = document.getElementById('progressSection');
    const progressFill = document.getElementById('progressFill');
    const progressText = document.getElementById('progressText');
    const consoleContent = document.getElementById('consoleContent');

    const isLocal = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
    const serverURL = isLocal ? 'http://localhost:8000' : ''; // chemin relatif via la passerelle en production

    // ================== UPLOAD ==================

    function setupUploadZone(uploadZone, fileInput, fileType) {
        uploadZone.addEventListener('click', () => fileInput.click());

        uploadZone.addEventListener('dragover', (e) => {
            e.preventDefault();
            uploadZone.classList.add('dragover');
        });
        uploadZone.addEventListener('dragleave', () => uploadZone.classList.remove('dragover'));
        uploadZone.addEventListener('drop', (e) => {
            e.preventDefault();
            uploadZone.classList.remove('dragover');
            if (e.dataTransfer.files.length > 0) handleFileSelection(e.dataTransfer.files[0], fileType, uploadZone);
        });
        fileInput.addEventListener('change', (e) => {
            if (e.target.files.length > 0) handleFileSelection(e.target.files[0], fileType, uploadZone);
        });
    }

    function handleFileSelection(file, fileType, uploadZone) {
        if (!file.name.endsWith('.csv')) {
            alert('Only CSV files are accepted.');
            return;
        }
        const expectedNames = { sport: 'Sport-Hierarchy.csv', class: 'Class-Hierarchy-V1.csv', data: 'IA-DAS-Data.csv' };
        if (!file.name.includes(expectedNames[fileType].split('.')[0])) {
            const confirmed = confirm(`The file name does not match the expected name (${expectedNames[fileType]}).\nContinue?`);
            if (!confirmed) return;
        }
        uploadedFiles[fileType] = file;
        uploadZone.classList.add('uploaded');
        uploadZone.querySelector('.upload-status').textContent = `✅ ${file.name} (${formatFileSize(file.size)})`;
        checkAllFilesUploaded();
        logToConsole(`File ready (${fileType}): ${file.name}`);
    }

    function formatFileSize(bytes) {
        if (bytes < 1024) return bytes + ' B';
        if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
        return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
    }

    function checkAllFilesUploaded() {
        const allUploaded = uploadedFiles.sport && uploadedFiles.class && uploadedFiles.data;
        rebuildBtn.disabled = !allUploaded;
        if (allUploaded) logToConsole('All files are ready. Click "Validate data".');
    }

    // ================== VALIDATION ==================

    async function fetchCurrentFusekiCounts() {
        try {
            const res = await fetch('api/fuseki-counts');
            if (!res.ok) return null;
            return await res.json();
        } catch (e) {
            console.warn('Stats Fuseki non disponibles:', e.message);
            return null;
        }
    }

    function readFileAsText(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = e => resolve(e.target.result);
            reader.onerror = reject;
            reader.readAsText(file, 'utf-8');
        });
    }

    function parseCSV(text, delimiter = ';') {
        // Parser respectant les champs entre guillemets (y compris multi-lignes)
        const normalized = text.replace(/\r\n/g, '\n').replace(/\r/g, '\n');
        const rawRows = [];
        let row = '';
        let inQuotes = false;
        for (const ch of normalized) {
            if (ch === '"') { inQuotes = !inQuotes; row += ch; }
            else if (ch === '\n' && !inQuotes) { if (row.trim()) rawRows.push(row); row = ''; }
            else { row += ch; }
        }
        if (row.trim()) rawRows.push(row);
        if (rawRows.length === 0) return [];

        function splitRow(line) {
            const vals = [];
            let val = '';
            let inQ = false;
            for (const ch of line) {
                if (ch === '"') { inQ = !inQ; }
                else if (ch === delimiter && !inQ) { vals.push(val.trim()); val = ''; }
                else { val += ch; }
            }
            vals.push(val.trim());
            return vals;
        }

        const headers = splitRow(rawRows[0]).map(h => h.replace(/^﻿/, '').replace(/^"|"$/g, ''));
        return rawRows.slice(1).map(line => {
            const vals = splitRow(line);
            return Object.fromEntries(headers.map((h, i) => [h, (vals[i] || '').replace(/^"|"$/g, '')]));
        });
    }

    async function runValidation() {
        rebuildBtn.disabled = true;
        rebuildBtn.textContent = 'Validating…';
        logToConsole('Reading and checking the CSV files…');

        try {
            const [dataText, classText, currentFusekiState] = await Promise.all([
                readFileAsText(uploadedFiles.data),
                readFileAsText(uploadedFiles.class),
                fetchCurrentFusekiCounts()
            ]);

            const dataRows = parseCSV(dataText).filter(r => Object.values(r).some(v => v));
            const classRows = parseCSV(classText);

            // Construire le référentiel de noms de concepts de la hiérarchie (exact + insensible à la casse)
            const hierarchyConcepts = new Set();
            const hierarchyLower = new Map(); // clé lowercase → valeur exacte dans la hiérarchie
            ['CLASS', 'sub-class 1', 'sub-class 2', 'sub-class 3', 'sub-class 4', 'sub-class 5'].forEach(col => {
                classRows.forEach(row => {
                    if (row[col]) {
                        const v = row[col].trim();
                        hierarchyConcepts.add(v);
                        hierarchyLower.set(v.toLowerCase(), v);
                    }
                });
            });

            // Colonnes obligatoires
            const requiredCols = ['DOI', 'VD', 'VI', 'ACADS', 'Sport_name', 'Sex', 'N'];
            const headers = Object.keys(dataRows[0] || {});
            const missingCols = requiredCols.filter(c => !headers.includes(c));

            // Statistiques
            const nbAnalyses = dataRows.length;
            const uniqueVDs = [...new Set(dataRows.map(r => r['VD']).filter(Boolean))];
            const uniqueVIs = [...new Set(dataRows.map(r => r['VI']).filter(Boolean))];
            const uniqueACADS = [...new Set(dataRows.map(r => r['ACADS']).filter(Boolean))];

            // Synonymes connus via skos:altLabel dans skos-acad-enrichment.ttl
            const KNOWN_ALT_LABELS = new Set([
                'Coach leadership style negative feedback',
                'Compulsive spending',
                'Negative reaction to imperfection',
                'Psychotic disorder',
                'Self-regulation of eating attitude',
                'Orthorexic eating behavior',
                'Restrictive eating',
                'Eating pathology',
                'Restrained eating',
                'Dietary restraint',
            ]);

            // Classer les unknown dependent variables : casse différente / synonyme altLabel / vraiment absentes
            const IGNORED_VDS = new Set(['N.A.', 'n.a.', 'NA', 'N/A', 'n/a', '-', '']);
            const caseMismatch = []; // { inData, inHierarchy }
            const knownAltLabels = [];
            const trulyAbsent = [];
            uniqueVDs.forEach(vd => {
                if (hierarchyConcepts.has(vd) || IGNORED_VDS.has(vd)) return;
                const match = hierarchyLower.get(vd.toLowerCase());
                if (match) caseMismatch.push({ inData: vd, inHierarchy: match });
                else if (KNOWN_ALT_LABELS.has(vd)) knownAltLabels.push(vd);
                else trulyAbsent.push(vd);
            });

            // Lignes avec champs critiques vides
            const emptyVD = dataRows.filter(r => !r['VD']).length;
            const emptyVI = dataRows.filter(r => !r['VI']).length;
            const emptyACADS = dataRows.filter(r => !r['ACADS']).length;

            lastValidatedCount = nbAnalyses;
            showValidationReport({
                nbAnalyses, uniqueVDs, uniqueVIs, uniqueACADS,
                caseMismatch, knownAltLabels, trulyAbsent, missingCols, emptyVD, emptyVI, emptyACADS,
                currentFusekiState
            });

        } catch (err) {
            logToConsole(`Validation error: ${err.message}`);
            rebuildBtn.disabled = false;
            rebuildBtn.textContent = 'Validate data';
        }
    }

    function showValidationReport(r) {
        const hasErrors = r.missingCols.length > 0;
        const hasWarnings = r.caseMismatch.length > 0 || r.trulyAbsent.length > 0 || r.emptyVD > 0 || r.emptyVI > 0 || r.emptyACADS > 0 || r.knownAltLabels.length > 0;

        let verdictClass, verdictText;
        if (hasErrors) {
            verdictClass = 'verdict-error';
            verdictText = `Validation failed: required columns are missing.`;
        } else if (hasWarnings) {
            verdictClass = 'verdict-warning';
            verdictText = `The file can be imported. Review the warnings below.`;
        } else {
            verdictClass = 'verdict-ok';
            verdictText = `Validation passed. Ready to rebuild.`;
        }

        const caseMismatchHtml = r.caseMismatch.length > 0 ? `
            <div class="unknown-variables mismatch">
                <h4>Capitalization differences (${r.caseMismatch.length}) — same concept with different capitalization</h4>
                <p style="font-size:12px;color:#7b6000;margin-bottom:8px;">These dependent variables exist in the hierarchy with different capitalization. Update the spellings in IA-DAS-Data.csv.</p>
                <table style="width:100%;font-size:13px;border-collapse:collapse;">
                    <tr style="font-weight:bold;border-bottom:1px solid #e0c070;">
                        <td style="padding:4px 8px;">In the data</td>
                        <td style="padding:4px 8px;">In the hierarchy</td>
                    </tr>
                    ${r.caseMismatch.map(m => `
                    <tr style="border-bottom:1px solid #ffeeba;">
                        <td style="padding:4px 8px;color:#c0392b;">${m.inData}</td>
                        <td style="padding:4px 8px;color:#27ae60;">${m.inHierarchy}</td>
                    </tr>`).join('')}
                </table>
            </div>` : '';

        const knownAltLabelsHtml = r.knownAltLabels.length > 0 ? `
            <div class="unknown-variables altlabel">
                <h4>Recognized alternative labels (${r.knownAltLabels.length}) — already recognized by the ontology</h4>
                <p style="font-size:12px;color:#1a5276;margin-bottom:8px;">These dependent variables have a <code>skos:altLabel</code> in the ontology and are recognized even though they are absent from the CSV hierarchy.</p>
                <ul>${r.knownAltLabels.map(v => `<li>${v}</li>`).join('')}</ul>
            </div>` : '';

        const trulyAbsentHtml = r.trulyAbsent.length > 0 ? `
            <div class="unknown-variables absent">
                <h4>Dependent variables missing from the hierarchy (${r.trulyAbsent.length}) — review with the research supervisors</h4>
                <p style="font-size:12px;color:#856404;margin-bottom:8px;">These dependent variables have no match in Class-Hierarchy-V1.csv. Check whether they should be added.</p>
                <ul>${r.trulyAbsent.slice(0, 20).map(v => `<li>${v}</li>`).join('')}
                    ${r.trulyAbsent.length > 20 ? `<li style="font-style:italic">...et ${r.trulyAbsent.length - 20} autres</li>` : ''}
                </ul>
            </div>` : '';

        const comparisonHtml = r.currentFusekiState && !r.currentFusekiState.error ? (() => {
            const curr = r.currentFusekiState;
            const deltaAnalyses = r.nbAnalyses - curr.analyses;
            const deltaConcepts = r.uniqueACADS.length - curr.concepts;
            const fmt = n => n > 0 ? `+${n}` : `${n}`;
            const cls = n => n > 0 ? 'delta-plus' : n < 0 ? 'delta-minus' : 'delta-zero';
            return `<div class="comparison-card">
                <h3>Comparison with the current dataset</h3>
                <div class="comparison-grid">
                    <div class="compare-col">
                        <div class="compare-label">Currently in Fuseki</div>
                        <div class="compare-value">${curr.analyses.toLocaleString()} analyses</div>
                        <div class="compare-value">${curr.concepts.toLocaleString()} DEAB concepts</div>
                    </div>
                    <div class="compare-arrow">→</div>
                    <div class="compare-col">
                        <div class="compare-label">New dataset</div>
                        <div class="compare-value">${r.nbAnalyses.toLocaleString()} analyses</div>
                        <div class="compare-value">${r.uniqueACADS.length.toLocaleString()} Unique DEAB outcomes</div>
                    </div>
                    <div class="compare-col">
                        <div class="compare-label">Delta</div>
                        <div class="compare-value ${cls(deltaAnalyses)}">${fmt(deltaAnalyses)} analyses</div>
                        <div class="compare-value ${cls(deltaConcepts)}">${fmt(deltaConcepts)} ACADS</div>
                    </div>
                </div>
            </div>`;
        })() : '';

        document.getElementById('validationContent').innerHTML = `
            ${comparisonHtml}
            <div class="validation-stats">
                <div class="stat-card">
                    <div class="stat-number">${r.nbAnalyses.toLocaleString()}</div>
                    <div class="stat-label">Analyses</div>
                </div>
                <div class="stat-card">
                    <div class="stat-number">${r.uniqueVDs.length}</div>
                    <div class="stat-label">Unique dependent variables</div>
                </div>
                <div class="stat-card">
                    <div class="stat-number">${r.uniqueVIs.length}</div>
                    <div class="stat-label">Unique independent variables</div>
                </div>
                <div class="stat-card">
                    <div class="stat-number">${r.uniqueACADS.length}</div>
                    <div class="stat-label">Unique DEAB outcomes</div>
                </div>
            </div>

            <div class="validation-checks">
                ${r.missingCols.length > 0
                    ? `<div class="check-item error"><span class="check-icon">✗</span>Missing columns: ${r.missingCols.join(', ')}</div>`
                    : `<div class="check-item ok"><span class="check-icon">✓</span>All required columns are present</div>`
                }
                ${r.emptyVD > 0
                    ? `<div class="check-item warning"><span class="check-icon">⚠</span>${r.emptyVD} rows without a dependent variable</div>`
                    : `<div class="check-item ok"><span class="check-icon">✓</span>Every row has a dependent variable</div>`
                }
                ${r.emptyVI > 0
                    ? `<div class="check-item warning"><span class="check-icon">⚠</span>${r.emptyVI} rows without an independent variable</div>`
                    : `<div class="check-item ok"><span class="check-icon">✓</span>Every row has an independent variable</div>`
                }
                ${r.emptyACADS > 0
                    ? `<div class="check-item warning"><span class="check-icon">⚠</span>${r.emptyACADS} rows without a DEAB outcome</div>`
                    : `<div class="check-item ok"><span class="check-icon">✓</span>Every row has a DEAB outcome</div>`
                }
                ${r.caseMismatch.length > 0
                    ? `<div class="check-item warning"><span class="check-icon">⚠</span>${r.caseMismatch.length} dependent variables with capitalization differences</div>`
                    : ''
                }
                ${r.knownAltLabels.length > 0
                    ? `<div class="check-item info"><span class="check-icon">ℹ</span>${r.knownAltLabels.length} dependent variables recognized as alternative labels (skos:altLabel)</div>`
                    : ''
                }
                ${r.trulyAbsent.length > 0
                    ? `<div class="check-item warning"><span class="check-icon">⚠</span>${r.trulyAbsent.length} dependent variables missing from the DEAB hierarchy</div>`
                    : `<div class="check-item ok"><span class="check-icon">✓</span>All dependent variables are recognized in the DEAB hierarchy</div>`
                }
            </div>

            ${caseMismatchHtml}
            ${knownAltLabelsHtml}
            ${trulyAbsentHtml}

            <div class="validation-verdict ${verdictClass}">${verdictText}</div>
        `;

        validationSection.style.display = 'block';
        validationSection.scrollIntoView({ behavior: 'smooth' });
        rebuildBtn.textContent = 'Validate data';
        rebuildBtn.disabled = false;

        logToConsole(`Validation complete: ${r.nbAnalyses} analyses, ${r.trulyAbsent.length} unknown dependent variables, ${r.emptyVD + r.emptyVI} empty fields`);
    }

    // ================== RECONSTRUCTION ==================

    async function startReconstruction() {
        validationSection.style.display = 'none';
        progressSection.style.display = 'block';
        confirmRebuildBtn.disabled = true;

        consoleContent.textContent = 'Starting the rebuild…\n';
        updateProgress(0, 'Preparing…');

        try {
            const formData = new FormData();
            formData.append('sportHierarchy', uploadedFiles.sport);
            formData.append('classHierarchy', uploadedFiles.class);
            formData.append('mainData', uploadedFiles.data);

            logToConsole('Uploading CSV files to the server…');
            updateProgress(10, 'Uploading files…');

            const response = await fetch('rebuild-ontology', {
    method: 'POST',
    headers: {
        Authorization: `Bearer ${sessionStorage.getItem('adminToken') || ''}`
    },
    body: formData
});

            if (!response.ok) throw new Error(`Server error: ${response.status} ${response.statusText}`);

            const reader = response.body?.getReader();
            const decoder = new TextDecoder();

            if (reader) {
                await processStreamingResponse(reader, decoder);
            } else {
                handleReconstructionResult(await response.json());
            }

        } catch (error) {
            logToConsole(`ERROR: ${error.message}`);
            updateProgress(0, 'Error');
            confirmRebuildBtn.disabled = false;
        }
    }

    async function processStreamingResponse(reader, decoder) {
        let buffer = '';
        while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            buffer += decoder.decode(value, { stream: true });
            const lines = buffer.split('\n');
            buffer = lines.pop();
            for (const line of lines) {
                if (line.trim()) processProgressLine(line.trim());
            }
        }
        if (buffer.trim()) processProgressLine(buffer.trim());
    }

    function processProgressLine(line) {
        try {
            const data = JSON.parse(line);
            if (data.progress !== undefined) updateProgress(data.progress, data.message || 'In progress…');
            if (data.log) logToConsole(data.log);
            if (data.error) logToConsole(`ERROR: ${data.error}`);
            if (data.success) {
                updateProgress(100, 'Rebuild complete!');
                logToConsole('Rebuild completed successfully.');
                // Enregistrer l'entrée dans l'historique
                const now = new Date().toISOString();
                localStorage.setItem('lastOntologyUpdate', now);
                const history = JSON.parse(localStorage.getItem('updateHistory') || '[]');
                history.unshift({ date: now, analyses: lastValidatedCount });
                localStorage.setItem('updateHistory', JSON.stringify(history.slice(0, 20)));
                // Rafraîchir le cache qualité après rebuild
               fetch('api/quality-check').then(r => r.json()).then(data => {
                    if (!data.error) {
                        localStorage.setItem('qualitySummary', JSON.stringify({
                            doublons: data.doublons || 0,
                            broken: data.broken || 0,
                            cycles: 0,
                            timestamp: data.timestamp || new Date().toISOString()
                        }));
                    }
                }).catch(() => {});
                setTimeout(() => {
                    alert('The ontology was rebuilt successfully.\nThe new ontology is ready to use.');
                    window.location.href = './index.html';
                }, 2000);
            }
        } catch (e) {
            logToConsole(line);
        }
    }

    function handleReconstructionResult(result) {
        if (result.success) {
            updateProgress(100, 'Done!');
            logToConsole('Rebuild completed successfully.');
            setTimeout(() => {
                alert('Ontology rebuilt!');
                window.location.href = './update-page.html';
            }, 1000);
        } else {
            logToConsole(`Erreur: ${result.error || 'Unknown error'}`);
            updateProgress(0, 'Erreur');
            confirmRebuildBtn.disabled = false;
        }
    }

    // ================== UI ==================

    function updateProgress(percentage, message) {
        progressFill.style.width = `${percentage}%`;
        progressText.textContent = `${percentage}% - ${message}`;
    }

    function logToConsole(message) {
        const timestamp = new Date().toLocaleTimeString();
        consoleContent.textContent += `[${timestamp}] ${message}\n`;
        consoleContent.scrollTop = consoleContent.scrollHeight;
    }

    // ================== EVENT LISTENERS ==================

    setupUploadZone(sportUpload, document.getElementById('sportFile'), 'sport');
    setupUploadZone(classUpload, document.getElementById('classFile'), 'class');
    setupUploadZone(dataUpload, document.getElementById('dataFile'), 'data');

    rebuildBtn.addEventListener('click', runValidation);

    confirmRebuildBtn.addEventListener('click', () => {
        const confirmed = confirm(
            'WARNING!\n\nThis operation will completely replace the existing ontology.\nAll current data will be permanently deleted.\n\nAre you sure you want to continue?'
        );
        if (confirmed) startReconstruction();
    });

    backToUploadBtn.addEventListener('click', () => {
        validationSection.style.display = 'none';
        rebuildBtn.disabled = false;
    });

    cancelBtn.addEventListener('click', () => {
        if (confirm('Cancel and return to the update page?')) {
            window.location.href = './update-page.html';
        }
    });

    logToConsole('Interface de reconstruction prête');
    logToConsole('Veuillez uploader les 3 fichiers CSV requis');
});
