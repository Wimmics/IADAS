class InputCompetenceComponent extends HTMLElement {
    constructor() {
        super();
        this.selectedQuestion = null;
        this.questionDefinitions = {
            "vcq-cq7": { text: "How many analyses involve female participants competing in sport in studies conducted in France?", description: '' },
            "vcq-1": { text: "How many occurrences of each specific UEAB are represented in ATHENA, and do these counts match the source data?", description: '' },
            "vcq-2": { text: "How many occurrences of each UEAB category are represented in ATHENA, and do these counts match the source data?", description: '' },
            "vcq-3": { text: "How many occurrences of each psychosocial and sociocultural factor are represented in ATHENA, and do these counts match the source data?", description: '' },
            "vcq-4": { text: "How many occurrences of each psychosocial and sociocultural factor category are represented in ATHENA, and do these counts match the source data?", description: '' },
            "vcq-5": { text: "How many occurrences of each association type (risk, protective, non-significant, ambiguous) are represented in ATHENA, and do these counts match the source data?", description: '' },
            "vcq-6": { text: "How many occurrences of each type of sport practiced are represented in ATHENA, and do these counts match the source data?", description: '' },
            "vcq-7": { text: "How many occurrences of each sport subcategory are represented in ATHENA, and do these counts match the source data?", description: '' },
            "vcq-8": { text: "How many occurrences of each sport practice are represented in ATHENA, and do these counts match the source data?", description: '' },
            "vcq-9": { text: "How many occurrences of sport level are represented in ATHENA, and do these counts match the source data?", description: '' },
            "scq-1.1": { text: "Which specific UEAB are represented in ATHENA?", description: '' },
            "scq-1.2": { text: "Which categories of UEAB are represented in ATHENA?", description: '' },
            "scq-2.1": { text: "Which specific psychosocial and sociocultural factors are represented in ATHENA?", description: '' },
            "scq-2.2": { text: "To which categories do these factors belong?", description: '' },
            "scq-3.1": { text: "What types of associations between psychosocial and sociocultural factors and UEAB are represented?", description: '' },
            "scq-3.2": { text: "What strengths of association are reported between psychosocial and sociocultural factors and UEAB?", description: '' },
            "scq-4": { text: "What bibliographic and methodological information is available for the scientific articles represented in ATHENA?", description: '' },
            "scq-5.1": { text: "Which instruments are used to assess UEAB?", description: '' },
            "scq-5.2": { text: "Which instruments are used to assess psychosocial and sociocultural factors?", description: '' },
            "scq-6.1": { text: "What types of sports are practiced by the investigated populations?", description: '' },
            "scq-6.2": { text: "To which sport subcategories do the investigated sports belong?", description: '' },
            "scq-6.3": { text: "Which specific sports are practiced by the investigated populations?", description: '' },
            "scq-6.4": { text: "At what levels do the investigated populations participate in sport?", description: '' },
            "scq-6.5": { text: "What are the exercise frequencies of the investigated populations?", description: '' },
            "scq-6.6": { text: "How many years of sport experience do the investigated populations have?", description: '' },
            "scq-6.7": { text: "What are the sample sizes of the investigated populations?", description: '' },
            "rcq-1": { text: "Which records in ATHENA involve one or more UEAB?", description: '' },
            "rcq-2": { text: "Which records in ATHENA involve one or more psychosocial or sociocultural factor?", description: '' },
            "rcq-example-1": { text: "Which psychosocial or sociocultural factors are reported as protective factors for UEAB among competitive athletes?", description: '' },
            "rcq-example-2": { text: "Which records in ATHENA involve risk associations related to disordered eating among athletes practicing aesthetic sport?", description: '' },
            "rcq-example-3": { text: "Which records in ATHENA involve eating disorders among 16-year-old female gymnasts, and which psychosocial or sociocultural factors are associated with them?", description: '' },
            "rcq-example-4": { text: "Which psychosocial or sociocultural factors are reported as ambiguous factors for UEAB in studies published between 2024 and 2026?", description: '' },
        };
    }

    connectedCallback() {
        this.initializeComponent();
    }

    async initializeComponent() {
        await this.loadTemplate();
        this.setupEventListeners();
    }

    async loadTemplate() {
        try {
            const response = await fetch('./input-competence-component/input-competence-component.html');
            if (response.ok) {
                const htmlContent = await response.text();
                this.innerHTML = htmlContent;
            } else {
                this.loadFallbackTemplate();
            }
        } catch (error) {
            console.log('Chargement du template externe échoué, utilisation du fallback');
            this.loadFallbackTemplate();
        }
    }

    loadFallbackTemplate() {
        this.innerHTML = `
            <div class="competence-input-container">
                <div class="header-controls">
                    <h2>Guided questions</h2>
                </div>

                <div class="accordion-section scoping-questions" style="display:none;">
                    <div class="accordion-item">
                        <div class="accordion-header" data-toggle="scoping-group-0">
                            <h3>CQ 1. Unhealthy eating attitudes and behaviors</h3>
                            <span class="accordion-icon">▼</span>
                        </div>
                        <div class="accordion-content" id="scoping-group-0">
                            <button type="button" class="sub-option" data-question="scq-1.1"><span>CQ 1.1. Which specific UEAB are represented in ATHENA?</span></button>
                            <button type="button" class="sub-option" data-question="scq-1.2"><span>CQ 1.2. Which categories of UEAB are represented in ATHENA?</span></button>
                        </div>
                    </div>
                    <div class="accordion-item">
                        <div class="accordion-header" data-toggle="scoping-group-1">
                            <h3>CQ 2. Psychosocial and sociocultural factors</h3>
                            <span class="accordion-icon">▼</span>
                        </div>
                        <div class="accordion-content" id="scoping-group-1">
                            <button type="button" class="sub-option" data-question="scq-2.1"><span>CQ 2.1. Which specific psychosocial and sociocultural factors are represented in ATHENA?</span></button>
                            <button type="button" class="sub-option" data-question="scq-2.2"><span>CQ 2.2. To which categories do these factors belong?</span></button>
                        </div>
                    </div>
                    <div class="accordion-item">
                        <div class="accordion-header" data-toggle="scoping-group-2">
                            <h3>CQ 3. Association characteristics</h3>
                            <span class="accordion-icon">▼</span>
                        </div>
                        <div class="accordion-content" id="scoping-group-2">
                            <button type="button" class="sub-option" data-question="scq-3.1"><span>CQ 3.1. What types of associations between psychosocial and sociocultural factors and UEAB are represented?</span></button>
                            <button type="button" class="sub-option" data-question="scq-3.2"><span>CQ 3.2. What strengths of association are reported between psychosocial and sociocultural factors and UEAB?</span></button>
                        </div>
                    </div>
                    <div class="accordion-item">
                        <div class="accordion-header" data-toggle="scoping-group-3">
                            <h3>CQ 4. Bibliographic and methodological information</h3>
                            <span class="accordion-icon">▼</span>
                        </div>
                        <div class="accordion-content" id="scoping-group-3">
                            <button type="button" class="sub-option" data-question="scq-4"><span>CQ 4. What bibliographic and methodological information is available for the scientific articles represented in ATHENA?</span></button>
                        </div>
                    </div>
                    <div class="accordion-item">
                        <div class="accordion-header" data-toggle="scoping-group-4">
                            <h3>CQ 5. Measurement instruments</h3>
                            <span class="accordion-icon">▼</span>
                        </div>
                        <div class="accordion-content" id="scoping-group-4">
                            <button type="button" class="sub-option" data-question="scq-5.1"><span>CQ 5.1. Which instruments are used to assess UEAB?</span></button>
                            <button type="button" class="sub-option" data-question="scq-5.2"><span>CQ 5.2. Which instruments are used to assess psychosocial and sociocultural factors?</span></button>
                        </div>
                    </div>
                    <div class="accordion-item">
                        <div class="accordion-header" data-toggle="scoping-group-5">
                            <h3>CQ 6. Sport and study population characteristics</h3>
                            <span class="accordion-icon">▼</span>
                        </div>
                        <div class="accordion-content" id="scoping-group-5">
                            <button type="button" class="sub-option" data-question="scq-6.1"><span>CQ 6.1. What types of sports are practiced by the investigated populations?</span></button>
                            <button type="button" class="sub-option" data-question="scq-6.2"><span>CQ 6.2. To which sport subcategories do the investigated sports belong?</span></button>
                            <button type="button" class="sub-option" data-question="scq-6.3"><span>CQ 6.3. Which specific sports are practiced by the investigated populations?</span></button>
                            <button type="button" class="sub-option" data-question="scq-6.4"><span>CQ 6.4. At what levels do the investigated populations participate in sport?</span></button>
                            <button type="button" class="sub-option" data-question="scq-6.5"><span>CQ 6.5. What are the exercise frequencies of the investigated populations?</span></button>
                            <button type="button" class="sub-option" data-question="scq-6.6"><span>CQ 6.6. How many years of sport experience do the investigated populations have?</span></button>
                            <button type="button" class="sub-option" data-question="scq-6.7"><span>CQ 6.7. What are the sample sizes of the investigated populations?</span></button>
                        </div>
                    </div>
                </div>

                <div class="accordion-section validation-questions" style="display:none;">
                    <div class="accordion-item">
                        <button type="button" class="sub-option" data-question="vcq-cq7">
                            <span>CQ 7. How many analyses involve female participants competing in sport in studies conducted in France?</span>
                        </button>
                    </div>
                    <div class="accordion-item">
                        <button type="button" class="sub-option" data-question="vcq-1">
                            <span>VCQ 1. How many occurrences of each specific UEAB are represented in ATHENA, and do these counts match the source data?</span>
                        </button>
                    </div>
                    <div class="accordion-item">
                        <button type="button" class="sub-option" data-question="vcq-2">
                            <span>VCQ 2. How many occurrences of each UEAB category are represented in ATHENA, and do these counts match the source data?</span>
                        </button>
                    </div>
                    <div class="accordion-item">
                        <button type="button" class="sub-option" data-question="vcq-3">
                            <span>VCQ 3. How many occurrences of each psychosocial and sociocultural factor are represented in ATHENA, and do these counts match the source data?</span>
                        </button>
                    </div>
                    <div class="accordion-item">
                        <button type="button" class="sub-option" data-question="vcq-4">
                            <span>VCQ 4. How many occurrences of each psychosocial and sociocultural factor category are represented in ATHENA, and do these counts match the source data?</span>
                        </button>
                    </div>
                    <div class="accordion-item">
                        <button type="button" class="sub-option" data-question="vcq-5">
                            <span>VCQ 5. How many occurrences of each association type (risk, protective, non-significant, ambiguous) are represented in ATHENA, and do these counts match the source data?</span>
                        </button>
                    </div>
                    <div class="accordion-item">
                        <button type="button" class="sub-option" data-question="vcq-6">
                            <span>VCQ 6. How many occurrences of each type of sport practiced are represented in ATHENA, and do these counts match the source data?</span>
                        </button>
                    </div>
                    <div class="accordion-item">
                        <button type="button" class="sub-option" data-question="vcq-7">
                            <span>VCQ 7. How many occurrences of each sport subcategory are represented in ATHENA, and do these counts match the source data?</span>
                        </button>
                    </div>
                    <div class="accordion-item">
                        <button type="button" class="sub-option" data-question="vcq-8">
                            <span>VCQ 8. How many occurrences of each sport practice are represented in ATHENA, and do these counts match the source data?</span>
                        </button>
                    </div>
                    <div class="accordion-item">
                        <button type="button" class="sub-option" data-question="vcq-9">
                            <span>VCQ 9. How many occurrences of sport level are represented in ATHENA, and do these counts match the source data?</span>
                        </button>
                    </div>
                </div>

                <div class="accordion-section relationship-questions">
                    <div class="accordion-item">
                        <div class="accordion-header" data-toggle="rcq-core">
                            <h3>Core relationship questions</h3>
                            <span class="accordion-icon">▼</span>
                        </div>
                        <div class="accordion-content" id="rcq-core">
                            <button type="button" class="sub-option" data-question="rcq-1"><span>CQ 1. Which records in ATHENA involve one or more UEAB?</span></button>
                            <button type="button" class="sub-option" data-question="rcq-2"><span>CQ 2. Which records in ATHENA involve one or more psychosocial or sociocultural factor?</span></button>
                        </div>
                    </div>
                    <div class="accordion-item">
                        <div class="accordion-header" data-toggle="rcq-examples">
                            <h3>Examples with predefined criteria</h3>
                            <span class="accordion-icon">▼</span>
                        </div>
                        <div class="accordion-content" id="rcq-examples">
                            <button type="button" class="sub-option" data-question="rcq-example-1"><span>Example 1. Which psychosocial or sociocultural factors are reported as protective factors for UEAB among competitive athletes?</span></button>
                            <button type="button" class="sub-option" data-question="rcq-example-2"><span>Example 2. Which records in ATHENA involve risk associations related to disordered eating among athletes practicing aesthetic sport?</span></button>
                            <button type="button" class="sub-option" data-question="rcq-example-3"><span>Example 3. Which records in ATHENA involve eating disorders among 16-year-old female gymnasts, and which psychosocial or sociocultural factors are associated with them?</span></button>
                            <button type="button" class="sub-option" data-question="rcq-example-4"><span>Example 4. Which psychosocial or sociocultural factors are reported as ambiguous factors for UEAB in studies published between 2024 and 2026?</span></button>
                        </div>
                    </div>
                </div>

                <div class="selected-question" id="selectedQuestion" style="display: none;">
                    <div class="selected-info">
                        <h4>Selected question</h4>
                        <p id="selectedQuestionText"></p>
                    </div>
                    <button id="searchBtn">Search</button>
                    <button id="resetBtn">Change question</button>
                </div>
            </div>
        `;
    }

    setupEventListeners() {
        const questionHeading = this.querySelector('.header-controls');
        const scopingList = this.querySelector('.scoping-questions');
        const validationList = this.querySelector('.validation-questions');
        const questionList = this.querySelector('.relationship-questions');

        if (questionHeading && scopingList && validationList && questionList) {
            questionHeading.insertAdjacentHTML('afterend', `
                <div role="group" aria-label="Competency question categories"
                     style="display:flex; flex-wrap:wrap; gap:8px; margin:12px 0;">
                    <button type="button" data-question-tab="scoping"
                            aria-pressed="true">
                        Scoping Competency Questions
                    </button>
                    <button type="button" data-question-tab="validation"
                            aria-pressed="false">
                        Validation Competency Questions
                    </button>
                    <button type="button" data-question-tab="relationships"
                            aria-pressed="false">
                        Relationship Competency Questions
                    </button>
                </div>
            `);

            const tabs = this.querySelectorAll('[data-question-tab]');

            const showQuestionTab = (activeTab) => {
                const category = activeTab.dataset.questionTab;
                this.resetSelection();

                tabs.forEach(tab => {
                    const active = tab === activeTab;
                    tab.setAttribute('aria-pressed', String(active));
                    tab.style.cssText = `
                        padding:8px 14px;
                        border:2px solid #2e6da4;
                        border-radius:8px;
                        cursor:pointer;
                        background:${active ? '#2e6da4' : 'white'};
                        color:${active ? 'white' : '#2e6da4'};
                    `;
                });

                scopingList.style.display = category === 'scoping' ? '' : 'none';
                questionList.style.display = category === 'relationships' ? '' : 'none';
                validationList.style.display = category === 'validation' ? '' : 'none';
            };

            tabs.forEach(tab => {
                tab.addEventListener('click', () => showQuestionTab(tab));
            });
            showQuestionTab(this.querySelector('[data-question-tab="scoping"]'));
        }
        // Gestion des headers d'accordéon avec toggle
        this.querySelectorAll('[data-toggle]').forEach(header => {
            header.addEventListener('click', (e) => {
                const targetId = header.getAttribute('data-toggle');
                this.toggleAccordion(targetId, header);
            });
        });

        // Gestion des questions directes (sans sous-options)
        this.querySelectorAll('[data-question]:not([data-toggle])').forEach(element => {
            element.addEventListener('click', (e) => {
                const questionId = element.getAttribute('data-question');
                this.selectQuestion(questionId);
            });
        });

        // Bouton rechercher
        const searchBtn = this.querySelector('#searchBtn');
        if (searchBtn) {
            searchBtn.addEventListener('click', () => this.handleSearch());
        }

        // Bouton reset
        const resetBtn = this.querySelector('#resetBtn');
        if (resetBtn) {
            resetBtn.addEventListener('click', () => this.resetSelection());
        }
    }

    toggleAccordion(targetId, header) {
        const content = this.querySelector(`#${targetId}`);
        
        if (!content) return;

        // Fermer les autres accordéons
        this.querySelectorAll('.accordion-content').forEach(otherContent => {
            if (otherContent.id !== targetId) {
                otherContent.classList.remove('expanded');
            }
        });

        this.querySelectorAll('[data-toggle]').forEach(otherHeader => {
            if (otherHeader !== header) {
                otherHeader.classList.remove('expanded');
            }
        });

        // Toggle l'accordéon actuel
        const isExpanded = content.classList.contains('expanded');
        
        if (isExpanded) {
            content.classList.remove('expanded');
            header.classList.remove('expanded');
        } else {
            content.classList.add('expanded');
            header.classList.add('expanded');
        }
    }

    selectQuestion(questionId) {
        this.selectedQuestion = questionId;
        
        // Retirer la sélection précédente
        this.querySelectorAll('.sub-option').forEach(option => {
            option.classList.remove('selected');
        });

        // Ajouter la sélection actuelle
        const selectedOption = this.querySelector(`[data-question="${questionId}"]`);
        if (selectedOption && selectedOption.classList.contains('sub-option')) {
            selectedOption.classList.add('selected');
        }

        // Afficher la section de question sélectionnée
        this.showSelectedQuestion(questionId);
    }

    showSelectedQuestion(questionId) {
        const selectedQuestionDiv = this.querySelector('#selectedQuestion');
        const questionTextP = this.querySelector('#selectedQuestionText');
        
        if (this.questionDefinitions[questionId]) {
            questionTextP.textContent = this.questionDefinitions[questionId].text;
            selectedQuestionDiv.style.display = 'block';
            
            // Faire défiler vers la question sélectionnée
            selectedQuestionDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
    }

    handleSearch() {
        if (!this.selectedQuestion) {
            alert('Select a question first.');
            return;
        }

        const questionDef = this.questionDefinitions[this.selectedQuestion];
        
        const searchData = {
            queryType: 'predefined_competence',
            questionId: this.selectedQuestion,
            questionText: questionDef.text,
            description: questionDef.description
        };

        console.log('Recherche accordéon lancée:', searchData);

        // Émettre l'événement pour la page parent
        this.dispatchEvent(new CustomEvent('search', {
            detail: searchData,
            bubbles: true
        }));
    }

    resetSelection() {
        this.selectedQuestion = null;
        
        // Cacher la section de question sélectionnée
        const selectedQuestionDiv = this.querySelector('#selectedQuestion');
        selectedQuestionDiv.style.display = 'none';
        
        // Retirer toutes les sélections
        this.querySelectorAll('.sub-option').forEach(option => {
            option.classList.remove('selected');
        });
        
        // Fermer tous les accordéons
        this.querySelectorAll('.accordion-content').forEach(content => {
            content.classList.remove('expanded');
        });
        
        this.querySelectorAll('[data-toggle]').forEach(header => {
            header.classList.remove('expanded');
        });
    }

    // Méthodes publiques
    reset() {
        this.resetSelection();
    }

    getSelectedQuestion() {
        if (!this.selectedQuestion) return null;
        
        const questionDef = this.questionDefinitions[this.selectedQuestion];
        return {
            id: this.selectedQuestion,
            text: questionDef.text,
            description: questionDef.description
        };
    }
}

// Enregistrer le composant
customElements.define('input-competence-component', InputCompetenceComponent);
