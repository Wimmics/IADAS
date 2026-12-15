// JavaScript pour le formulaire d'ajout d'analyse
document.addEventListener('DOMContentLoaded', function () {
    console.log('Page d\'ajout d\'analyse chargée');

    const form = document.getElementById('addAnalysisForm');
    const submitBtn = document.getElementById('submitBtn');
    const previewBtn = document.getElementById('previewBtn');

    // Fonction pour remplacer les champs vides par "N.A."
    function replaceEmptyFields() {
        const allInputs = form.querySelectorAll('input, textarea, select');

        allInputs.forEach(input => {
            if (!input.value || input.value.trim() === '') {
                input.value = 'N.A.';
            }
        });
    }

    // Fonction pour collecter toutes les données du formulaire
    function collectFormData() {
        const formData = new FormData(form);
        const data = {};

        // Convertir FormData en objet simple
        for (let [key, value] of formData.entries()) {
            data[key] = value.trim() || 'N.A.';
        }

        console.log('Données collectées:', data);
        return data;
    }

    // Fonction de prévisualisation
    function showPreview() {
        console.log('Prévisualisation demandée');

        // Remplacer les champs vides par "N.A."
        replaceEmptyFields();

        // Collecter les données
        const data = collectFormData();

        // Créer la fenêtre de prévisualisation
        const previewWindow = window.open('', 'preview', 'width=800,height=600,scrollbars=yes');

        const previewHTML = `
        <!DOCTYPE html>
        <html>
        <head>
            <title>Preview — New analysis</title>
            <style>
                body { font-family: Arial, sans-serif; margin: 20px; }
                .section { margin-bottom: 30px; border: 1px solid #ddd; padding: 15px; border-radius: 8px; }
                .section h2 { color: #2c3e50; border-bottom: 2px solid #ecf0f1; padding-bottom: 10px; }
                .field { margin-bottom: 10px; }
                .field label { font-weight: bold; color: #34495e; }
                .field span { margin-left: 10px; }
                .na { color: #7f8c8d; font-style: italic; }
            </style>
        </head>
        <body>
            <h1>New analysis preview</h1>
            
            <div class="section">
                <h2>Article</h2>
                <div class="field"><label>DOI:</label><span class="${data.doi === 'N.A.' ? 'na' : ''}">${data.doi}</span></div>
                <div class="field"><label>Title:</label><span class="${data.title === 'N.A.' ? 'na' : ''}">${data.title}</span></div>
                <div class="field"><label>Authors:</label><span class="${data.authors === 'N.A.' ? 'na' : ''}">${data.authors}</span></div>
                <div class="field"><label>Journal:</label><span class="${data.journal === 'N.A.' ? 'na' : ''}">${data.journal}</span></div>
                <div class="field"><label>Year:</label><span class="${data.year === 'N.A.' ? 'na' : ''}">${data.year}</span></div>
                <div class="field"><label>Country:</label><span class="${data.country === 'N.A.' ? 'na' : ''}">${data.country}</span></div>
                <div class="field"><label>Study type:</label><span class="${data.studyType === 'N.A.' ? 'na' : ''}">${data.studyType}</span></div>
            </div>
            
            <div class="section">
                <h2>Analysis</h2>
                <div class="field"><label>ID:</label><span class="${data.analysisId === 'N.A.' ? 'na' : ''}">${data.analysisId}</span></div>
                <div class="field"><label>Type:</label><span class="${data.typeOfAnalysis === 'N.A.' ? 'na' : ''}">${data.typeOfAnalysis}</span></div>
                <div class="field"><label>Multiplicity:</label><span class="${data.analysisMultiplicity === 'N.A.' ? 'na' : ''}">${data.analysisMultiplicity}</span></div>
                <div class="field"><label>Sample size:</label><span class="${data.sampleSizeMobilized === 'N.A.' ? 'na' : ''}">${data.sampleSizeMobilized}</span></div>
            </div>
            
            <div class="section">
                <h2>Population</h2>
                <div class="field"><label>Total sample size:</label><span class="${data.sampleSize === 'N.A.' ? 'na' : ''}">${data.sampleSize}</span></div>
                <div class="field"><label>Gender:</label><span class="${data.gender === 'N.A.' ? 'na' : ''}">${data.gender}</span></div>
                <div class="field"><label>Description:</label><span class="${data.population === 'N.A.' ? 'na' : ''}">${data.population}</span></div>
            </div>
            
            <div class="section">
                <h2>Sport</h2>
                <div class="field"><label>Name:</label><span class="${data.sportName === 'N.A.' ? 'na' : ''}">${data.sportName}</span></div>
                <div class="field"><label>Level:</label><span class="${data.sportLevel === 'N.A.' ? 'na' : ''}">${data.sportLevel}</span></div>
            </div>
            
            <div class="section">
                <h2>Variables</h2>
                <h3>Dependent variable</h3>
                <div class="field"><label>DV name:</label><span class="${data.vdName === 'N.A.' ? 'na' : ''}">${data.vdName}</span></div>
                <div class="field"><label>DV category:</label><span class="${data.vdCategory === 'N.A.' ? 'na' : ''}">${data.vdCategory}</span></div>
                
                <h3>Independent variable</h3>
                <div class="field"><label>IV name:</label><span class="${data.viName === 'N.A.' ? 'na' : ''}">${data.viName}</span></div>
                <div class="field"><label>IV category:</label><span class="${data.viCategory === 'N.A.' ? 'na' : ''}">${data.viCategory}</span></div>
            </div>
            
            <div class="section">
                <h2>Statistical relationships</h2>
                <div class="field"><label>Correlation coefficient (r):</label><span class="${data.degreR === 'N.A.' ? 'na' : ''}">${data.degreR}</span></div>
                <div class="field"><label>p-value:</label><span class="${data.degreP === 'N.A.' ? 'na' : ''}">${data.degreP}</span></div>
                <div class="field"><label>R²:</label><span class="${data.degreR2 === 'N.A.' ? 'na' : ''}">${data.degreR2}</span></div>
                <div class="field"><label>Outcome:</label><span class="${data.resultatRelation === 'N.A.' ? 'na' : ''}">${data.resultatRelation}</span></div>
            </div>
            
            <button onclick="window.close()" style="padding: 10px 20px; background: #2980b9; color: white; border: none; border-radius: 5px; margin-top: 20px;">Close</button>
        </body>
        </html>`;

        previewWindow.document.write(previewHTML);
        previewWindow.document.close();
    }

    // Fonction pour envoyer les requêtes SPARQL au serveur
    // Fonction pour envoyer les requêtes SPARQL au serveur - VERSION CORRIGÉE
    // Fonction pour envoyer les requêtes SPARQL au serveur - VERSION COMPLÈTEMENT CORRIGÉE
    async function sendToServer(formData, sparqlQueries) {
        console.log(' Sending to the server…');

        // ✅ CORRECTION : URL cohérente avec endpoint correct
        const serverURL = 'update-analysis'; // passerelle en production

        const payload = {
            formData: formData,
            sparqlQueries: sparqlQueries
        };

        console.log('Payload à envoyer:', {
            serverURL: serverURL,
            formDataKeys: Object.keys(formData),
            queryCount: Object.keys(sparqlQueries).length,
            queryNames: Object.keys(sparqlQueries)
        });

        try {
            const response = await fetch(serverURL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(payload)
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const responseData = await response.json();

            console.log(' Réponse serveur:', {
                status: response.status,
                success: responseData.success,
                message: responseData.message
            });

            // Retourner selon le statut
            if (response.status === 200) {
                // Succès complet
                return {
                    success: true,
                    data: responseData,
                    status: response.status
                };
            } else if (response.status === 207) {
                // Succès partiel (Multi-Status)
                return {
                    success: false,
                    partial: true,
                    data: responseData,
                    status: response.status
                };
            } else {
                // Erreur
                return {
                    success: false,
                    data: responseData,
                    status: response.status
                };
            }

        } catch (error) {
            console.error(' Erreur réseau:', error);
            throw new Error(`Could not connect to the server: ${error.message}`);
        }
    }

    // Fonction de soumission du formulaire (VERSION SERVEUR)
    function submitForm(event) {
        event.preventDefault();
        console.log('Soumission du formulaire');

        // Remplacer les champs vides par "N.A."
        replaceEmptyFields();

        // Collecter les données
        const data = collectFormData();

        // Afficher un loading
        submitBtn.textContent = 'Generating SPARQL…';
        submitBtn.disabled = true;
        submitBtn.classList.add('loading');

        // Générer les requêtes SPARQL
        try {
            console.log('=== GÉNÉRATION DES REQUÊTES SPARQL ===');
            const generator = new SPARQLGenerator();
            const sparqlQueries = generator.generateAllInserts(data);

            console.log('Requêtes SPARQL générées avec succès:');
            Object.keys(sparqlQueries).forEach(name => {
                console.log(` ${name}`);
            });

            // Envoyer au serveur
            submitBtn.textContent = 'Sending to the server…';

            sendToServer(data, sparqlQueries)
                .then(result => {
                    console.log(' Réponse finale du serveur:', result);

                    if (result.success) {
                        // Succès complet
                        const successMsg = `✅ Analysis added successfully.
                        
📊 Results:
• ${result.data.results.successCount} objects created
• Execution time: ${result.data.executionTime}ms
• Analysis ID: ${result.data.analysisId}

All objects were created in Fuseki.`;

                        alert(successMsg);
                        
                        // Mettre à jour la date de dernière mise à jour
                        if (typeof window.updateHomePageDate === 'function') {
                            window.updateHomePageDate();
                        }

                        // Optionnel : réinitialiser le formulaire
                        if (confirm('Reset the form to add another analysis?')) {
                            form.reset();
                        }

                    } else if (result.partial) {
                        // Succès partiel
                        const partialMsg = `⚠️ Analysis partially added
                        
📊 Results:
• ${result.data.results.successCount}/${result.data.results.totalQueries} objects created
• ${result.data.results.errorCount} errors
• Execution time: ${result.data.executionTime}ms

Check the browser console for error details.`;

                        alert(partialMsg);

                    } else {
                        // Échec complet
                        const errorMsg = `❌ Could not add the analysis
                        
Error: ${result.data.message}
Execution time: ${result.data.executionTime}ms

Check the browser console for details.`;

                        alert(errorMsg);
                    }
                })
                .catch(error => {
                    console.error(' Erreur lors de l\'envoi:', error);
                    alert(`Could not connect to the server:
                    
${error.message}

Check that the SPARQL server is running on port 8003.`);
                })
                .finally(() => {
                    // Réinitialiser le bouton dans tous les cas
                    submitBtn.textContent = 'Add analysis';
                    submitBtn.disabled = false;
                    submitBtn.classList.remove('loading');
                });

        } catch (error) {
            console.error('Erreur lors de la génération SPARQL:', error);
            alert('Could not generate the SPARQL queries. Check the browser console.');

            // Réinitialiser le bouton
            submitBtn.textContent = 'Add analysis';
            submitBtn.disabled = false;
            submitBtn.classList.remove('loading');
        }
    }

    // Événements
    if (previewBtn) {
        previewBtn.addEventListener('click', showPreview);
        console.log('Gestionnaire prévisualisation attaché');
    }

    if (submitBtn && form) {
        form.addEventListener('submit', submitForm);
        console.log('Gestionnaire soumission attaché');
    }

    // Fonction utilitaire pour débugger et tester SPARQL
    window.debugForm = function () {
        console.log('=== DEBUG FORMULAIRE ET SPARQL ===');
        replaceEmptyFields();
        const data = collectFormData();
        console.table(data);

        // Tester la génération SPARQL
        if (typeof SPARQLGenerator !== 'undefined') {
            console.log('\n=== TEST GÉNÉRATION SPARQL ===');
            const generator = new SPARQLGenerator();
            const queries = generator.generateAllInserts(data);

            Object.entries(queries).forEach(([name, query]) => {
                console.log(`\n--- ${name.toUpperCase()} ---`);
                console.log(query);
            });

            return { formData: data, sparqlQueries: queries };
        } else {
            console.error('SPARQLGenerator non disponible !');
            return { formData: data };
        }
    };

    // Fonction pour tester une requête SPARQL spécifique
    window.testSingleQuery = function (queryType) {
        const data = collectFormData();
        const generator = new SPARQLGenerator();

        const methodMap = {
            'article': 'generateArticleInsert',
            'analysis': 'generateAnalysisInsert',
            'population': 'generatePopulationInsert',
            'sport': 'generateSportInsert',
            'variables': 'generateVDInsert',
            'relations': 'generateRelationsInsert'
        };

        if (methodMap[queryType]) {
            const query = generator[methodMap[queryType]](data);
            console.log(`=== REQUÊTE ${queryType.toUpperCase()} ===`);
            console.log(query);
            return query;
        } else {
            console.error('Type de requête invalide. Types disponibles:', Object.keys(methodMap));
        }
    };

    console.log('JavaScript d\'ajout d\'analyse initialisé');
    console.log('Utilise debugForm() dans la console pour voir les données');
    
    // ========== INITIALISATION DE L'AUTOCOMPLÉTION ==========
    
    // Attendre que tous les services soient chargés
    setTimeout(async () => {
        try {
            console.log('🎯 Initialisation de l\'autocomplétion...');
            
            // Initialiser le gestionnaire d'autocomplétion
            if (window.autocompleteManager) {
                await window.autocompleteManager.init();
                
                // Activer l'autocomplétion sur le formulaire
                const success = window.enableFormAutocomplete('#addAnalysisForm');
                
                if (success) {
                    console.log('✅ Autocomplétion activée avec succès');
                    
                    // Afficher les statistiques
                    const stats = window.autocompleteManager.getStats();
                    console.log(`📊 ${stats.activeComponents} champs avec autocomplétion activés`);
                    
                    // Message informatif pour l'utilisateur
                    console.log('💡 L\'autocomplétion est maintenant active sur les champs de texte');
                    console.log('   Tapez dans un champ pour voir les suggestions depuis l\'ontologie');
                    
                } else {
                    console.error('❌ Échec de l\'activation de l\'autocomplétion');
                }
                
            } else {
                console.error('❌ Gestionnaire d\'autocomplétion non disponible');
            }
            
        } catch (error) {
            console.error('❌ Erreur lors de l\'initialisation de l\'autocomplétion:', error);
        }
    }, 1000); // Petit délai pour s'assurer que tout est chargé
    
    // Fonction de debug pour l'autocomplétion
    window.debugAutocompleteForm = function() {
        console.log('=== DEBUG AUTOCOMPLÉTION FORMULAIRE ===');
        
        if (window.autocompleteManager) {
            const stats = window.autocompleteManager.getStats();
            console.table(stats.fields);
            
            if (window.ontologyAutocomplete) {
                const cacheStats = window.ontologyAutocomplete.getCacheStats();
                console.log('Cache stats:', cacheStats);
            }
            
            return stats;
        } else {
            console.error('Gestionnaire d\'autocomplétion non disponible');
            return null;
        }
    };
    
    // Test d'une suggestion spécifique
    window.testFieldAutocomplete = async function(fieldName, query = '') {
        if (window.ontologyAutocomplete) {
            console.log(`🧪 Test autocomplétion pour "${fieldName}" avec requête "${query}"`);
            const suggestions = await window.ontologyAutocomplete.getSuggestions(fieldName, query);
            console.log(`📋 ${suggestions.length} suggestions trouvées:`, suggestions);
            return suggestions;
        } else {
            console.error('Service d\'ontologie non disponible');
            return [];
        }
    };
});