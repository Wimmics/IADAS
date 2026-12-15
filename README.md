# IA-CAD User Guide

<img src="services/files/front/assets/logo_IA-CAD-No-Background.png" alt="IA-CAD logo" width="220">

**Authors** — Fatima Zahra Amara and Imane Amraoui  
**Audience** — Anyone who wants to use the IA-CAD project interface.

## Installation and deployment

### Local installation with Docker

**Prerequisites**

- Docker and Docker Compose. [Docker installation guide](https://docs.docker.com/get-docker/)
- Ports 8000, 8002, 8003, 8005, and 3030 must be available.

See [Alternative installation](#alternative-installation-without-docker) if Docker is unavailable.

#### Option 1 — With Git

1. Clone the repository.

   ```bash
   git clone https://github.com/Wimmics/IADAS.git
   cd IADAS
   ```

2. Start the application.

   ```bash
   docker-compose up -d
   ```

#### Option 2 — Direct download

1. Open the [IADAS repository](https://github.com/Wimmics/IADAS), choose **Code → Download ZIP**, and extract the archive.
2. Open a terminal in the extracted folder and start the services.

   ```bash
   cd IADAS-main  # Use the actual name of the extracted folder.
   docker-compose up -d
   ```

Once the services are running, open the [IA-CAD application](http://localhost:8000) or the [Fuseki interface](http://localhost:3030).

| Service | Role | Port |
| --- | --- | ---: |
| Frontend | User interface | 8002 |
| Gateway | Request routing and authentication | 8000 |
| SPARQL Generator | Query generation | 8003 |
| Database Service | Ontology rebuilding and statistics | 8005 |
| Fuseki | RDF database | 3030 |

### Production deployment on the i3S server

The root `docker-compose.yml` builds images from source for local use. The [online IA-CAD instance](http://iadas.i3s.unice.fr/iadas/index.html) uses the configuration described in the [deployment guide](deploy/README.md).

### Alternative installation without Docker

This option requires manually configuring the services.

**Prerequisites**

- Node.js 16 or later.
- Java 11 or later for Fuseki.

1. Download the project as described in Option 2.
2. Download [Apache Jena Fuseki](https://jena.apache.org/download/), extract it, and configure it with the files in the project's `fuseki/` directory.
3. From the project root, open a separate terminal for each service.

   **Frontend**

   ```bash
   cd services/files
   npm install
   node index.js
   ```

   **Gateway**

   ```bash
   cd services/gateway
   npm install
   node index.js
   ```

   **SPARQL Generator**

   ```bash
   cd services/SPARQL-Generator
   npm install
   node index.js
   ```

4. Start Fuseki with the project configuration.

Docker is the simpler installation option because it manages the service dependencies.

## Using the application

### Home page

| Menu item | Purpose |
| --- | --- |
| **Custom Query** | Build a SPARQL query using independent and dependent variables, relationship outcomes, age, sex, and other criteria. |
| **Guided Query** | Run predefined SPARQL queries that answer competency questions. For example, “Which disordered eating attitudes and behaviors have an ambiguous relationship outcome?” |
| **Update the ontology** | Add, edit, or delete analyses, or rebuild the ontology from new CSV files. An administrator password is required. |
| **View statistics** | See database-wide statistics, including analysis counts, effect size distributions, duplicate checks, and hierarchy information. |
| **Contact** | Find contact information for the research team. |
| **Learn more** | Find project updates and background information about IA-CAD. |

## Custom Query

The page has two main areas. The **query panel** contains the search filters, and the **results area** displays the query results.

### Query filters

- **Independent variables (IVs)** — Select the factors to investigate.
- **Dependent variables (DVs)** — Select the outcomes to investigate.
- **Demographic criteria** — Filter by age, sex, or population.
- **Relationship outcomes** — Filter by relationship type, such as positive, negative, or ambiguous.

For example, select **Female** and **Depression** to find analyses involving depression in female study populations.

### Result views

- **Table** — View results as rows and columns. Click a linked analysis ID to open the corresponding analysis details.
- **Graph** — Double-click a node to open the analyses linked to it. Select an analysis to view its details. Available analyses can be exported to PDF with their APA references. Right-click and hold a node to view the hierarchy of the selected variable.
- **SPARQL** — View the generated query. You can run it on a compatible SPARQL server or tool, such as GraphDB or Protégé.

### Export options

| Format | Purpose |
| --- | --- |
| **Export PNG** | Save an image of the graph. |
| **Export to Excel** | Save results in an Excel workbook for further analysis. |
| **Export Turtle** | Export the relevant part of the ontology for use in another tool. |

## Guided Query

Use the expandable sections and drop-down menus to build a guided question. The application generates the corresponding SPARQL query.

The results area offers the same table, graph, and SPARQL views as Custom Query, along with PNG, Excel, and Turtle exports and the same graph interactions.

## Ontology administration

An administrator password is required to access this area.

- **Edit an analysis** — Edit the metadata, relationships, and properties of an existing analysis. Saved changes are written to Fuseki.
- **Add an analysis** — Add an analysis to the ontology, including its bibliographic references and metadata.
- **Delete an analysis** — Remove an obsolete or incorrect analysis.

The source guide describes change history and automatic backups as part of the administration workflow.

## Support

- Use **Contact** to reach the research team for assistance.
- Use **Learn more** for additional information about the project.
