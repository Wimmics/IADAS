# ATHENA — Competency Questions and SPARQL Queries
- Scoping questions define the ontology’s domain and scope.
- Validation questions check the accuracy of the ontology’s content.
- Relationship questions examine the characteristics of associations.

## Table 1. Scoping Competency Questions (SCQ)

| ID | Purpose | Competency questions | Data column | Example data |
| --- | --- | --- | --- | --- |
| CQ 1. | CQ 1. Identify UEAB represented in ATHENA | What unhealthy eating attitudes and behaviors (UEAB) are represented in ATHENA? |  |  |
| CQ 1.1 | Identify specific UEAB | Which specific UEAB are represented in ATHENA? | AD | Anorexia, bulimia, drive for muscularity |
| CQ 1.2 | Identify categories of UEAB | To which category defined in ATHENA does this UEAB belong? | AH | Eating disorders, disordered eating |
| CQ 2. | Identify psychosocial and sociocultural factors represented in ATHENA | What psychosocial and sociocultural factors are represented in ATHENA? |  |  |
| CQ 2.1. | Identify specific factors | Which specific psychosocial and sociocultural factors are represented in ATHENA? | AK | Perfectionism, social support, perception of sociocultural pressures from media, alcohol use |
| CQ 2.2. | Identify categories of factors | To which categories do these factors belong? | AN | Intrapersonal, interpersonal, socioenvironmental, behavioral |
| CQ 3. | Identify the characteristics of associations between psychosocial and sociocultural factors and UEAB | What characteristics of associations between psychosocial and sociocultural factors and UEAB are represented in ATHENA? |  |  |
| CQ 3.1. | Identify the types of associations | What types of associations between psychosocial and sociocultural factors and UEAB are represented? | BD | Risk, protective, ambiguous, non-significant |
| CQ 3.2. | Identify the strengths of association | What strengths of association are reported between psychosocial and sociocultural factors and UEAB? | BB | Strong, moderate, weak |
| CQ 4. | Identify bibliographic information of the scientific articles | What bibliographic and methodological information is available for the scientific articles represented in ATHENA? | A, D, E, F, G, H, I, J | DOI, title, authors, year, journal, country, continent, study design |
| CQ 5. | Identify measurement instruments used in study | Which measurement instruments are represented in ATHENA? |  |  |
| CQ 5.1. | Instruments used for UEAB | Which instruments are used to assess UEAB? | AF | EAT-26, EDE-Q |
| CQ 5.2. | Instrument used for psychosocial and sociocultural factors | Which instruments are used to assess psychosocial and sociocultural factors? | AM | WPS, SATAQ |
| CQ 6. | Identify sporting and population characteristics of the investigated samples | What sporting and population characteristics are represented in ATHENA? |  |  |
| CQ 6.1. | Type of sport practiced | What types of sports are practiced by the investigated populations? | T | Individual, team |
| CQ 6.2. | Subcategory of sport | To which sport subcategories do the investigated sports belong? | U | Aesthetic, ball game, endurance, power, technical, weight sensitive |
| CQ 6.3. | Sport name | Which specific sports are practiced by the investigated populations? | V | Dance, basketball |
| CQ 6.4. | Sport level | At what levels do the investigated populations participate in sport? | X | Competitive, recreational |
| CQ 6.5. | Exercise frequency | What are the exercise frequencies of the investigated populations? | Z, AA | Mean exercise frequency, range exercise frequency |
| CQ 6.6. | Years of experience | How many years of sport experience do the investigated populations have? | AB, AC | Mean years of experience, range years of experience |
| CQ 6.7. | Sample size | What are the sample sizes of the investigated populations? | K | N=60 |

## Table 2. Validation Competency Questions (VCQ)

| ID | Purpose | Competency questions | Related CQs | Example |
| --- | --- | --- | --- | --- |
| CQ 7. | Determine the number of occurrences according to selected criteria | How many occurrences meet a given set of selected criteria in ATHENA? |  |  |
| VCQ 1. | Validate number of UEAB represented in ATHENA | How many occurrences of each specific UEAB are represented in ATHENA, and do these counts match the source data? | CQ 1.1 + CQ7 | Anorexia n=5<br>Bulimia n=239 |
| VCQ 2. | Validate UEAB category occurrences | How many occurrences of each UEAB category are represented in ATHENA, and do these counts match the source data? | CQ 1.2 + CQ7 | Eating disorders n=809<br>Disordered eating n=232 |
| VCQ 3. | Validate psychosocial and sociocultural factors occurrence counts | How many occurrences of each psychosocial and sociocultural factor are represented in ATHENA, and do these counts match the source data? | CQ 2.1 + CQ7 | Alcohol use n=8<br>General pressures n=72<br>Athlete identity n=22<br>Media information n=13 |
| VCQ 4. | Validate psychosocial and sociocultural factor category occurrences | How many occurrences of each psychosocial and sociocultural factor category are represented in ATHENA, and do these counts match the source data? | CQ 2.2 + CQ7 | Behavioral factors n=89<br>Interpersonal factors n=328<br>Intrapersonal factors n=1258<br>Socioenvironmental n=98 |
| VCQ 5. | Validate type of association | How many occurrences of each association type (risk, protective, non-significant, ambiguous) are represented in ATHENA, and do these counts match the source data? | CQ 3.1 + CQ7 | Protective n=246 |
| VCQ 6. | Validate type of sport occurrences counts | How many occurrences of each type of sport practiced are represented in ATHENA, and do these counts match the source data? | CQ 6.1 + CQ7 | Individual n=766 |
| VCQ 7 | Validate sport subcategory occurrence counts | How many occurrences of each sport subcategory are represented in ATHENA, and do these counts match the source data? | CQ 6.2 + CQ7 | Aesthetic n=389 |
| VCQ 8. | Validate specific sport occurrence counts | How many occurrences of each sport practice are represented in ATHENA, and do these counts match the source data? | CQ 6.3 + CQ7 | Ultramarathons n=4 |
| VCQ 9. | Validate sport level occurrence counts | How many occurrences of sport level are represented in ATHENA, and do these counts match the source data? | CQ 6.4 + CQ7 | Competitive n=1017 |

## Table 3. Relationship Competency Questions (RCQ)

### Step 1. Select one of the two competency questions

| ID | Competency question | Concept selection level |
| --- | --- | --- |
| CQ 1. | Which records in ATHENA involve one or more UEAB? | UEAB category (eating disorders)<br>Subcategory (bulimia)<br>Specific UEAB (bulimia and food preoccupation) |
| CQ 2. | Which records in ATHENA involve one or more psychosocial or sociocultural factor? | Category of factors (intrapersonal, interpersonal, socioenvironmental, behavioral)<br>Subcategory (personality, motivational climate, sport specific pressures, performance)<br>Specific factor (anxiety, weight pressures, social media pressures, injury) |

Notes: One of the two core competency questions (CQ 1 or CQ 2) must first be selected to initiate the query. Additional selection criteria can then be applied individually or in combination to refine the retrieved records.

### Step 2. Apply additional selection criteria

| ID | Selection dimension | Available selection criteria |
| --- | --- | --- |
| D1 | Associated concepts | UEAB [category, sub-category, specific]<br>RQ: to be selected only if CQ 2 was chosen in step 1 |
| D2 | Association nature | Risk |
| D3 | Association strength | Strong |
| D4 | Bibliographic information | DOI<br>Title<br>Author<br>Publication year<br>Journal of publication<br>Country<br>Continent<br>Study design |
| D5 | Measurement instruments | UEAB measurement tool [Selection in the list or custom query]<br>Psychosocial or sociocultural measurement tools [Selection in the list or custom query] |
| D6 | Sport type | Individual<br>Team |
| D7 | Sport subcategory | Aesthetic<br>Ball game<br>Endurance<br>Power<br>Technical<br>Weight-sensitive<br>Multisport |
| D8 | Sport discipline | Name of sport [Selection in the list or custom query] |
| D9 | Sport level | Competitive<br>Recreational |
| D10 | Exercise frequency | Low: &lt;5h/week<br>Moderate: 6-10h/week<br>High: 11-15h/week<br>Intensive: &gt;16h/week<br>Custom query |
| D11 | Sport experience | Beginner: &lt;2 years<br>Intermediate: 2-7 years<br>Experienced: 8-15 years<br>Expert: &gt;16 years<br>Custom query |
| D12 | Sample size | [Selection in the list or custom query] |
| D13 | Age | Adolescent (15-18 years)<br>Young adult (19-25 years)<br>Adult (26-35 years)<br>Middle-aged adult (36-50 years)<br>Older adult (51-80 years)<br>Custom query |
| D14 | Sex | Female<br>Male<br>Mixed |

Notes: The scope and intended uses of ATHENA were specified through relationship competency questions. These questions were organized around two complementary entry points: (1) unhealthy eating attitudes and behaviors (UEAB) and (2) psychosocial or sociocultural factors. One entry point must first be selected, after which additional criteria related to the associated concepts, statistical association characteristics, bibliographic and methodological information, measurement instruments, and sport or population characteristics can be applied individually or in combination. This modular structure allows multiple information needs to be addressed without defining a separate competency question for each possible combination.

### Examples of user-defined relationship competency questions

| User information need | Selected criteria | Resulting query |
| --- | --- | --- |
| A sport practitioner wants to identify psychosocial and sociocultural factors reported as protective factors for UEAB among competitive athletes | CQ2+D2 + D9 | Which psychosocial or sociocultural factors are reported as protective factors for UEAB among competitive athletes? |
| A researcher wants to examine risk associations involving disordered eating in aesthetic sport | CQ1 + D2 + D7 | Which records in ATHENA involve risk associations related to disordered eating among athletes practicing aesthetic sport? |
| A coach wants to identify psychosocial and sociocultural factors associated with eating disorders among 16-year-old female gymnasts | CQ1 + D1 + D8 + D13 + D14 | Which records in ATHENA involve eating disorders among 16-year-old female gymnasts, and which psychosocial or sociocultural factors are associated with them? |
| A researcher wants to identify psychosocial and sociocultural factors reported as ambiguous factors for UEAB in studies published between 2024 and 2026 | CQ 2 + D2 + D4 | Which psychosocial or sociocultural factors are reported as ambiguous factors for UEAB in studies published between 2024 and 2026? |

## SPARQL queries

Run each code block independently in the Fuseki dataset that contains the analysis records and the controlled vocabularies. The queries follow the [IACAD RML mapping](https://github.com/khaoulafatima/IACAD/blob/main/pipeline-ontologie/mapping/mapping-ontology.ttl) and the [query generator](https://github.com/khaoulafatima/IACAD/blob/main/services/SPARQL-Generator/index.js).

The mapping links dependent variables to UEAB concepts and independent variables to factor concepts in the corresponding analysis patterns. The queries use those roles. For validation, an occurrence is one distinct analysis per criterion. Compare the returned counts with the examples only when the RDF and spreadsheet cover the same records and use the same counting unit.

### Scoping queries

#### CQ 1 and CQ 1.1–1.2 — Ueab concepts and categories

```sparql
PREFIX iadas: <http://ns.inria.fr/iadas/ontology/>
PREFIX skos: <http://www.w3.org/2004/02/skos/core#>
PREFIX rdfs: <http://www.w3.org/2000/01/rdf-schema#>

SELECT DISTINCT ?ueab ?label ?category ?categoryLabel
WHERE {
  ?analysis iadas:hasRelation ?relation .
  ?relation iadas:hasDependentVariable/iadas:refersToVariable ?ueab .
  OPTIONAL { ?ueab (skos:prefLabel|rdfs:label) ?label . }
  OPTIONAL {
    ?ueab (skos:broader|^skos:narrower|rdfs:subClassOf)+ ?category .
    FILTER NOT EXISTS { ?category (skos:broader|^skos:narrower|rdfs:subClassOf) ?parent . }
    OPTIONAL { ?category (skos:prefLabel|rdfs:label) ?categoryLabel . }
  }
}
```

#### CQ 2 and CQ 2.1–2.2 — Factor concepts and categories

```sparql
PREFIX iadas: <http://ns.inria.fr/iadas/ontology/>
PREFIX skos: <http://www.w3.org/2004/02/skos/core#>
PREFIX rdfs: <http://www.w3.org/2000/01/rdf-schema#>

SELECT DISTINCT ?factor ?label ?category ?categoryLabel
WHERE {
  ?analysis iadas:hasRelation ?relation .
  ?relation iadas:hasIndependentVariable/iadas:refersToVariable ?factor .
  OPTIONAL { ?factor (skos:prefLabel|rdfs:label) ?label . }
  OPTIONAL {
    ?factor (skos:broader|^skos:narrower|rdfs:subClassOf)+ ?category .
    FILTER NOT EXISTS { ?category (skos:broader|^skos:narrower|rdfs:subClassOf) ?parent . }
    OPTIONAL { ?category (skos:prefLabel|rdfs:label) ?categoryLabel . }
  }
}
```

#### CQ 3 and CQ 3.1–3.2 — Association type and strength

```sparql
PREFIX iadas: <http://ns.inria.fr/iadas/ontology/>

SELECT DISTINCT ?type ?strength
WHERE {
  ?analysis iadas:hasRelation ?relation .
  OPTIONAL { ?relation iadas:resultatRelation ?type . }
  OPTIONAL { ?relation iadas:relationDegreeSecondary|^iadas:hasRelation/iadas:relationDegree ?strength . }
  FILTER(BOUND(?type) || BOUND(?strength))
}
```

The mapping exposes country. Continent is available only if the dataset supplies a country-to-continent mapping.

#### CQ 4 — Article metadata

```sparql
PREFIX iadas: <http://ns.inria.fr/iadas/ontology/>
PREFIX bibo: <http://purl.org/ontology/bibo/>
PREFIX dcterms: <http://purl.org/dc/terms/>

SELECT DISTINCT ?doi ?title ?authors ?year ?journal ?country ?design
WHERE {
  ?article iadas:hasAnalysis ?analysis .
  OPTIONAL { ?article bibo:doi ?doi . }
  OPTIONAL { ?article dcterms:title ?title . }
  OPTIONAL { ?article dcterms:creator ?authors . }
  OPTIONAL { ?article dcterms:date ?year . }
  OPTIONAL { ?article bibo:journal ?journal . }
  OPTIONAL { ?article iadas:country ?country . }
  OPTIONAL { ?article iadas:studyType ?design . }
}
```

#### CQ 5 and CQ 5.1–5.2 — Measurement instruments

```sparql
PREFIX iadas: <http://ns.inria.fr/iadas/ontology/>
PREFIX skos: <http://www.w3.org/2004/02/skos/core#>
PREFIX rdfs: <http://www.w3.org/2000/01/rdf-schema#>

SELECT DISTINCT ?role ?instrument ?label
WHERE {
  ?analysis iadas:hasRelation ?relation .
  VALUES (?property ?role) {
    (iadas:hasDependentVariable "UEAB")
    (iadas:hasIndependentVariable "Psychosocial or sociocultural factor")
  }
  ?relation ?property ?variable .
  ?variable iadas:measure ?instrument .
  OPTIONAL { ?instrument (skos:prefLabel|rdfs:label) ?label . }
}
```

#### CQ 6 and CQ 6.1–6.4 — Sport, category, type, and level

```sparql
PREFIX iadas: <http://ns.inria.fr/iadas/ontology/>
PREFIX skos: <http://www.w3.org/2004/02/skos/core#>
PREFIX rdfs: <http://www.w3.org/2000/01/rdf-schema#>

SELECT DISTINCT ?sport ?sportLabel ?category ?categoryLabel ?type ?level
WHERE {
  ?analysis iadas:hasSport ?sport .
  OPTIONAL { ?sport (skos:prefLabel|rdfs:label) ?sportLabel . }
  OPTIONAL {
    ?sport iadas:sportCategory|iadas:sportSubcategory ?category .
    OPTIONAL { ?category (skos:prefLabel|rdfs:label) ?categoryLabel . }
  }
  OPTIONAL { { ?analysis iadas:sportPracticeType ?type . } UNION { ?sport iadas:sportPracticeType ?type . } }
  OPTIONAL { ?analysis iadas:hasPopulation/iadas:sportLevel ?level . }
}
```

#### CQ 6.5–6.6 — Exercise frequency and experience

```sparql
PREFIX iadas: <http://ns.inria.fr/iadas/ontology/>

SELECT DISTINCT ?analysis ?statistic ?mean ?min ?max ?unit ?description
WHERE {
  ?analysis iadas:hasPopulation ?population .
  ?population iadas:hasStatistics ?stats .
  VALUES ?statistic { iadas:ExerciseFrequencyStatistics iadas:YearsOfExperienceStatistics }
  ?stats a ?statistic .
  OPTIONAL { ?stats iadas:hasMeanValue|iadas:hasmeanValue ?mean . }
  OPTIONAL { ?stats iadas:hasMinValue|iadas:hasminValue ?min . }
  OPTIONAL { ?stats iadas:hasMaxValue|iadas:hasmaxValue ?max . }
  OPTIONAL { ?stats iadas:hasStatUnit ?unit . }
  OPTIONAL { ?stats iadas:hasDescription ?description . }
}
```

#### CQ 6.7 — Sample sizes

```sparql
PREFIX iadas: <http://ns.inria.fr/iadas/ontology/>

SELECT DISTINCT ?analysis ?population ?sampleSize
WHERE {
  ?analysis iadas:hasPopulation ?population .
  ?population iadas:sampleSize ?sampleSize .
}
```

### Validation queries

#### CQ 7 — Count distinct analyses matching a criterion

```sparql
PREFIX iadas: <http://ns.inria.fr/iadas/ontology/>

SELECT (COUNT(DISTINCT ?analysis) AS ?occurrences)
WHERE {
  ?analysis iadas:hasPopulation ?population .
  ?population iadas:sportLevel ?level .
  FILTER(LCASE(STR(?level)) = "competitive")
}
```

#### VCQ 1 — Specific UEAB

```sparql
PREFIX iadas: <http://ns.inria.fr/iadas/ontology/>

SELECT ?criterion (COUNT(DISTINCT ?analysis) AS ?occurrences)
WHERE {
  ?analysis iadas:hasRelation ?relation .
  ?relation iadas:hasDependentVariable/iadas:refersToVariable ?criterion .
}
GROUP BY ?criterion
ORDER BY DESC(?occurrences) ?criterion
```

#### VCQ 2 — UEAB category

```sparql
PREFIX iadas: <http://ns.inria.fr/iadas/ontology/>
PREFIX skos: <http://www.w3.org/2004/02/skos/core#>
PREFIX rdfs: <http://www.w3.org/2000/01/rdf-schema#>

SELECT ?criterion (COUNT(DISTINCT ?analysis) AS ?occurrences)
WHERE {
  ?analysis iadas:hasRelation ?relation .
  ?relation iadas:hasDependentVariable/iadas:refersToVariable ?ueab .
  ?ueab (skos:broader|^skos:narrower|rdfs:subClassOf)+ ?criterion .
  FILTER NOT EXISTS { ?criterion (skos:broader|^skos:narrower|rdfs:subClassOf) ?parent . }
}
GROUP BY ?criterion
ORDER BY DESC(?occurrences) ?criterion
```

#### VCQ 3 — Specific factor

```sparql
PREFIX iadas: <http://ns.inria.fr/iadas/ontology/>

SELECT ?criterion (COUNT(DISTINCT ?analysis) AS ?occurrences)
WHERE {
  ?analysis iadas:hasRelation ?relation .
  ?relation iadas:hasIndependentVariable/iadas:refersToVariable ?criterion .
}
GROUP BY ?criterion
ORDER BY DESC(?occurrences) ?criterion
```

#### VCQ 4 — Factor category

```sparql
PREFIX iadas: <http://ns.inria.fr/iadas/ontology/>
PREFIX skos: <http://www.w3.org/2004/02/skos/core#>
PREFIX rdfs: <http://www.w3.org/2000/01/rdf-schema#>

SELECT ?criterion (COUNT(DISTINCT ?analysis) AS ?occurrences)
WHERE {
  ?analysis iadas:hasRelation ?relation .
  ?relation iadas:hasIndependentVariable/iadas:refersToVariable ?factor .
  ?factor (skos:broader|^skos:narrower|rdfs:subClassOf)+ ?criterion .
  FILTER NOT EXISTS { ?criterion (skos:broader|^skos:narrower|rdfs:subClassOf) ?parent . }
}
GROUP BY ?criterion
ORDER BY DESC(?occurrences) ?criterion
```

#### VCQ 5 — Association type

```sparql
PREFIX iadas: <http://ns.inria.fr/iadas/ontology/>

SELECT ?criterion (COUNT(DISTINCT ?analysis) AS ?occurrences)
WHERE {
  ?analysis iadas:hasRelation ?relation .
  ?relation iadas:resultatRelation ?criterion .
}
GROUP BY ?criterion
ORDER BY DESC(?occurrences) ?criterion
```

#### VCQ 6 — Sport type

```sparql
PREFIX iadas: <http://ns.inria.fr/iadas/ontology/>

SELECT ?criterion (COUNT(DISTINCT ?analysis) AS ?occurrences)
WHERE {
  { ?analysis iadas:sportPracticeType ?criterion . }
  UNION
  { ?analysis iadas:hasSport/iadas:sportPracticeType ?criterion . }
}
GROUP BY ?criterion
ORDER BY DESC(?occurrences) ?criterion
```

#### VCQ 7 — Sport subcategory

```sparql
PREFIX iadas: <http://ns.inria.fr/iadas/ontology/>

SELECT ?criterion (COUNT(DISTINCT ?analysis) AS ?occurrences)
WHERE {
  ?analysis iadas:hasSport/(iadas:sportCategory|iadas:sportSubcategory) ?criterion .
}
GROUP BY ?criterion
ORDER BY DESC(?occurrences) ?criterion
```

#### VCQ 8 — Specific sport

```sparql
PREFIX iadas: <http://ns.inria.fr/iadas/ontology/>

SELECT ?criterion (COUNT(DISTINCT ?analysis) AS ?occurrences)
WHERE {
  ?analysis iadas:hasSport ?criterion .
}
GROUP BY ?criterion
ORDER BY DESC(?occurrences) ?criterion
```

#### VCQ 9 — Sport level

```sparql
PREFIX iadas: <http://ns.inria.fr/iadas/ontology/>

SELECT ?criterion (COUNT(DISTINCT ?analysis) AS ?occurrences)
WHERE {
  ?analysis iadas:hasPopulation/iadas:sportLevel ?criterion .
}
GROUP BY ?criterion
ORDER BY DESC(?occurrences) ?criterion
```

### Relationship queries

The existing generator uses the stored codes `+` for risk and `-` for protective associations. It uses `NS` in an older ambiguous query. The fourth example below selects explicitly ambiguous records because this document lists ambiguous and non-significant as separate categories. If the RDF stores only `NS`, a separate coding field or a corrected mapping is needed to distinguish them.

#### RCQ entry point 1 — Find records by ueab

```sparql
PREFIX iadas: <http://ns.inria.fr/iadas/ontology/>
PREFIX skos: <http://www.w3.org/2004/02/skos/core#>
PREFIX rdfs: <http://www.w3.org/2000/01/rdf-schema#>

SELECT DISTINCT ?analysis ?ueab ?label
WHERE {
  ?analysis iadas:hasRelation ?relation .
  ?relation iadas:hasDependentVariable/iadas:refersToVariable ?ueab .
  ?ueab (skos:broader|^skos:narrower|rdfs:subClassOf)* ?selectedConcept .
  ?selectedConcept (skos:prefLabel|rdfs:label) ?selectedLabel .
  FILTER(LCASE(STR(?selectedLabel)) = "bulimia")
  OPTIONAL { ?ueab (skos:prefLabel|rdfs:label) ?label . }
}
```

#### RCQ entry point 2 — Find records by factor

```sparql
PREFIX iadas: <http://ns.inria.fr/iadas/ontology/>
PREFIX skos: <http://www.w3.org/2004/02/skos/core#>
PREFIX rdfs: <http://www.w3.org/2000/01/rdf-schema#>

SELECT DISTINCT ?analysis ?factor ?label
WHERE {
  ?analysis iadas:hasRelation ?relation .
  ?relation iadas:hasIndependentVariable/iadas:refersToVariable ?factor .
  ?factor (skos:broader|^skos:narrower|rdfs:subClassOf)* ?selectedConcept .
  ?selectedConcept (skos:prefLabel|rdfs:label) ?selectedLabel .
  FILTER(LCASE(STR(?selectedLabel)) = "anxiety")
  OPTIONAL { ?factor (skos:prefLabel|rdfs:label) ?label . }
}
```

#### RCQ example 1 — Protective factors among competitive athletes

```sparql
PREFIX iadas: <http://ns.inria.fr/iadas/ontology/>
PREFIX skos: <http://www.w3.org/2004/02/skos/core#>
PREFIX rdfs: <http://www.w3.org/2000/01/rdf-schema#>

SELECT DISTINCT ?factor ?factorLabel
WHERE {
  ?analysis iadas:hasRelation ?relation .
  ?relation iadas:hasDependentVariable/iadas:refersToVariable ?ueab .
  ?relation iadas:hasIndependentVariable/iadas:refersToVariable ?factor .
  ?relation iadas:resultatRelation ?type .
  ?analysis iadas:hasPopulation/iadas:sportLevel ?level .
  FILTER(LCASE(STR(?type)) IN ("-", "protective"))
  FILTER(LCASE(STR(?level)) = "competitive")
  OPTIONAL { ?factor (skos:prefLabel|rdfs:label) ?factorLabel . }
}
```

#### RCQ example 2 — Risk associations involving disordered eating in aesthetic sports

```sparql
PREFIX iadas: <http://ns.inria.fr/iadas/ontology/>
PREFIX skos: <http://www.w3.org/2004/02/skos/core#>
PREFIX rdfs: <http://www.w3.org/2000/01/rdf-schema#>
PREFIX sportcat: <http://ns.inria.fr/iadas/sport-category-vocab/>

SELECT DISTINCT ?analysis ?ueab ?factor ?sport
WHERE {
  ?analysis iadas:hasRelation ?relation .
  ?relation iadas:hasDependentVariable/iadas:refersToVariable ?ueab .
  ?relation iadas:hasIndependentVariable/iadas:refersToVariable ?factor .
  ?ueab (skos:broader|^skos:narrower|rdfs:subClassOf)*/(skos:prefLabel|rdfs:label) ?selectedLabel .
  FILTER(LCASE(STR(?selectedLabel)) = "disordered eating")
  ?relation iadas:resultatRelation ?type .
  FILTER(LCASE(STR(?type)) IN ("+", "risk"))
  ?analysis iadas:hasSport ?sport .
  { ?sport iadas:sportCategory sportcat:Aesthetic . }
  UNION
  { ?sport iadas:sportSubcategory ?subcategory .
     FILTER(LCASE(STR(?subcategory)) = "aesthetic") }
}
```

The age filter in example 3 uses samples with a reported mean age of 16. The mapping supplies population-level statistics.

#### RCQ example 3 — Eating disorders in female gymnastics samples with a mean age of 16

```sparql
PREFIX iadas: <http://ns.inria.fr/iadas/ontology/>
PREFIX skos: <http://www.w3.org/2004/02/skos/core#>
PREFIX rdfs: <http://www.w3.org/2000/01/rdf-schema#>
PREFIX xsd: <http://www.w3.org/2001/XMLSchema#>

SELECT DISTINCT ?analysis ?ueab ?factor ?factorLabel ?sport
WHERE {
  ?analysis iadas:hasRelation ?relation .
  ?relation iadas:hasDependentVariable/iadas:refersToVariable ?ueab .
  ?relation iadas:hasIndependentVariable/iadas:refersToVariable ?factor .
  ?ueab (skos:broader|^skos:narrower|rdfs:subClassOf)*/(skos:prefLabel|rdfs:label) ?selectedLabel .
  FILTER(LCASE(STR(?selectedLabel)) = "eating disorders")
  ?analysis iadas:hasSport ?sport .
  ?sport (skos:broader|^skos:narrower|rdfs:subClassOf)*/(skos:prefLabel|rdfs:label) ?sportLabel .
  FILTER(LCASE(STR(?sportLabel)) = "gymnastics")
  ?analysis iadas:hasPopulation ?population .
  ?population iadas:gender ?gender ;
              iadas:hasStatistics ?ageStats .
  ?ageStats a iadas:AgeStatistics ;
            iadas:hasMeanValue ?meanAge .
  FILTER(LCASE(STR(?gender)) = "female" && xsd:decimal(?meanAge) = 16)
  OPTIONAL { ?factor (skos:prefLabel|rdfs:label) ?factorLabel . }
}
```

#### RCQ example 4 — Ambiguous associations in studies published from 2024 to 2026

```sparql
PREFIX iadas: <http://ns.inria.fr/iadas/ontology/>
PREFIX skos: <http://www.w3.org/2004/02/skos/core#>
PREFIX rdfs: <http://www.w3.org/2000/01/rdf-schema#>
PREFIX dcterms: <http://purl.org/dc/terms/>
PREFIX xsd: <http://www.w3.org/2001/XMLSchema#>

SELECT DISTINCT ?factor ?factorLabel ?year
WHERE {
  ?analysis iadas:hasRelation ?relation .
  ?relation iadas:hasDependentVariable/iadas:refersToVariable ?ueab .
  ?relation iadas:hasIndependentVariable/iadas:refersToVariable ?factor .
  ?article iadas:hasAnalysis ?analysis ;
           dcterms:date ?date .
  ?relation iadas:resultatRelation ?type .
  FILTER(LCASE(STR(?type)) = "ambiguous")
  BIND(xsd:integer(SUBSTR(STR(?date), 1, 4)) AS ?year)
  FILTER(?year >= 2024 && ?year <= 2026)
  OPTIONAL { ?factor (skos:prefLabel|rdfs:label) ?factorLabel . }
}
```
