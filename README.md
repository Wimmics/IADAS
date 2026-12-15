# IA-CAD — Guide d’installation et d’utilisation

<img src="services/files/front/assets/logo_IA-CAD-No-Background.png" alt="Logo IA-CAD" width="220">

**Auteures** — Fatima Zahra Amara et Imane Amraoui.

IA-CAD permet d’explorer **ATHENA**, une ontologie consacrée aux attitudes et comportements alimentaires défavorables à la santé (*unhealthy eating attitudes and behaviors*, UEAB) dans le sport et aux facteurs psychosociaux et socioculturels qui leur sont associés. L’interface, en anglais, s’adresse aux équipes de recherche, aux professionnels de santé et aux entraîneurs.

## Démarrer en local

1. Ouvrez Docker Desktop et vérifiez que le port **8000** est disponible.
2. Clonez le dépôt, ou téléchargez son archive ZIP et ouvrez un terminal à la racine du dossier extrait. [Dépôt IADAS](https://github.com/Wimmics/IADAS)
3. Définissez `JWT_SECRET` et `ADMIN_PASSWORD_HASH` dans le terminal. `ADMIN_PASSWORD_HASH` contient l’empreinte SHA‑256 du mot de passe administrateur, en hexadécimal. Si vous redémarrez une installation existante, réutilisez sa configuration.
4. Démarrez les services depuis la racine du dépôt.

```powershell
docker compose -p iadas-local -f docker-compose.yml -f compose.local.yml up -d --build
```

Ouvrez [IA-CAD sur le port 8000](http://127.0.0.1:8000/). Si le port est occupé, identifiez le service qui l’utilise avant de le libérer, ou choisissez un autre port hôte dans la section `gateway` de `compose.local.yml`.

### Connexion à Fuseki

Dans cette configuration du projet, **SPARQL Generator** et les **statistiques générales** interrogent le jeu de données `ds_up` à l’adresse `http://host.docker.internal:3030/ds_up/sparql`, depuis les conteneurs. Le jeu `ds_up` doit être chargé et accessible à cette adresse pour que ces fonctions aboutissent.

Le port **13030** déclaré dans `compose.local.yml` publie le conteneur Fuseki local. Cette publication, à elle seule, ne fournit pas le jeu `ds_up` sur le port **3030** attendu par les deux services.

| Service | Port hôte dans la configuration locale |
| --- | ---: |
| Passerelle et interface IA-CAD | 8000 |
| Frontend | 18002 |
| SPARQL Generator | 18003 |
| Fuseki local | 13030 |
| Database Service | 18005 |

Les instructions du serveur i3S figurent dans la [documentation de déploiement](deploy/README.md).

## Explorer l’ontologie

### Custom Query

Depuis l’accueil, ouvrez **Custom Query**. Sélectionnez les critères qui correspondent à votre recherche, puis cliquez sur **Search**. Vous pouvez combiner un UEAB ou un facteur, le type de relation et des caractéristiques de la population étudiée comme le sexe, l’âge ou le sport.

Par exemple, choisissez un UEAB et la valeur **Female** pour rechercher les analyses qui correspondent à ces deux critères. Une requête personnalisée sans filtre spécifique peut être limitée à **1 500 lignes**.

### Guided Query

Ouvrez **Guided Query**, choisissez une catégorie, sélectionnez une question et cliquez sur **Search**.

| Catégorie | Usage |
| --- | --- |
| **Scoping Competency Questions** | Explorer le périmètre d’ATHENA, dont les UEAB, les facteurs, les instruments de mesure, les articles, les sports et les populations étudiées. |
| **Validation Competency Questions** | Compter les occurrences dans ATHENA. Comparez ensuite les chiffres à votre fichier source. |
| **Relationship Competency Questions** | Rechercher des analyses associées à des UEAB ou à des facteurs. L’onglet contient deux questions principales et quatre exemples avec des critères prédéfinis. |

### Lire et exporter les résultats

| Vue | Contenu |
| --- | --- |
| **Table** | Affiche les lignes renvoyées. Lorsqu’un identifiant d’analyse apparaît comme lien, cliquez dessus pour ouvrir le détail de l’analyse. |
| **Graph** | Visualise les liens entre facteurs et UEAB lorsque les résultats contiennent les deux. Dans un graphe compatible, double-cliquez sur un nœud pour ouvrir les analyses associées. |
| **SPARQL** | Affiche la requête exécutée et les résultats JSON. |
| **Statistics** | Calcule des indicateurs à partir des lignes renvoyées par la recherche en cours. Les tableaux disponibles dépendent des colonnes du résultat. |

Le message **No results found** indique qu’aucune ligne ne correspond à la recherche. Dans **Guided Query**, une liste ou un comptage peut s’afficher dans **Table** même si la question ne permet pas de tracer un graphe de relations.

Selon la vue, **Export to Excel** et **Download CSV** permettent d’exporter les résultats. **Export PNG** permet d’enregistrer le graphique lorsqu’il est disponible.

## Consulter les statistiques générales

Sur l’accueil, cliquez sur **View statistics**, puis sur **Calculate statistics**. Le tableau de bord présente des indicateurs sur le jeu de données, dont le nombre d’analyses, les tailles d’effet renseignées, les analyses complexes et les contrôles de qualité. Les graphiques de taille d’effet dépendent de la présence des valeurs classées dans Fuseki.

## Administrer l’ontologie

Depuis l’accueil, cliquez sur **Update the ontology** et saisissez le mot de passe administrateur. Les opérations disponibles sont les suivantes.

- **Add an analysis** permet de saisir une nouvelle analyse. Utilisez **Preview** pour la relire avant l’enregistrement.
- **Edit an analysis** permet de rechercher une analyse par son identifiant, de modifier ses champs ou de la supprimer après confirmation.
- **Rebuild the ontology** permet de sélectionner les trois CSV sources et de produire un rapport avec **Validate data**. **Confirm and rebuild** remplace les données de l’ontologie dans Fuseki. Vérifiez le rapport et conservez une sauvegarde avant de confirmer.

## Informations et assistance

- **Learn more** présente le projet, les publics concernés et les partenaires de recherche.
- **Contact** présente les membres de l’équipe de recherche.
- En cas d’erreur locale, vérifiez l’état des services avec `docker compose -p iadas-local -f docker-compose.yml -f compose.local.yml ps`. La commande doit être exécutée dans le terminal où les variables de configuration sont définies.
