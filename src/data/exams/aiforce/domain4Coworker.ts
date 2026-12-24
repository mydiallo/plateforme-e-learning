import type { ExamQuestion } from '../../../types/exam';

export const domain4CoworkerQuestions: ExamQuestion[] = [
  {
    id: 'aif-d4-01',
    domainId: 'dom-coworker',
    objective: '5 Capabilities: Search, Ask, Act, Build, Resume',
    type: 'single',
    selectCount: 1,
    difficulty: 'foundational',
    promptEn:
      'A manager introduces Agentforce Coworker to business users and wants to summarize its five core capabilities. Which list accurately names all five?',
    promptFr:
      'Un manager présente Agentforce Coworker aux utilisateurs métier et souhaite résumer ses cinq capacités clés. Quelle liste les nomme toutes correctement ?',
    options: [
      {
        id: 'a',
        textEn: 'Search, Ask, Act, Build, and Resume.',
        textFr: 'Search (Rechercher), Ask (Interroger), Act (Agir), Build (Construire) et Resume (Reprendre).',
      },
      {
        id: 'b',
        textEn: 'Discover, Describe, Dispatch, Display, and Delete.',
        textFr: 'Discover, Describe, Dispatch, Display et Delete.',
        whyWrongFr: 'Discover/Describe/Dispatch/Display correspondent aux outils du serveur MCP Salesforce, pas aux 5 capacités d’Agentforce Coworker.',
        whyWrongEn: 'Discover/Describe/Dispatch/Display are Salesforce MCP Server tools, not Agentforce Coworker capabilities.',
      },
      {
        id: 'c',
        textEn: 'Compile, Deploy, Encrypt, Archive, and Backup.',
        textFr: 'Compile, Deploy, Encrypt, Archive et Backup.',
        whyWrongFr: 'Ces termes décrivent des tâches DevOps/infrastructure et non les capacités métier d’Agentforce Coworker.',
        whyWrongEn: 'Those are infrastructure/DevOps tasks rather than Coworker capabilities.',
      },
    ],
    correctOptionIds: ['a'],
    explanationFr:
      'Agentforce Coworker s’articule autour de 5 capacités complémentaires : Search (trouver du contenu multi-sources), Ask (poser des questions synthétisées), Act (exécuter des actions Salesforce), Build (créer de nouveaux livrables/artefacts) et Resume (reprendre un travail en cours).',
    explanationEn:
      'Agentforce Coworker provides five core capabilities: Search, Ask, Act, Build, and Resume.',
    examReflexFr: 'Vous voyez « 5 capacités Agentforce Coworker » → Search / Ask / Act / Build / Resume.',
    resourceRefId: 'res-d4-quickstart',
    videoTimestamp: '13:10',
  },
  {
    id: 'aif-d4-02',
    domainId: 'dom-coworker',
    objective: 'Difference between Resume and Build',
    type: 'single',
    selectCount: 1,
    difficulty: 'tricky',
    promptEn:
      'Yesterday, an account director started drafting a multi-section renewal brief inside Agentforce Coworker and stopped halfway through. Today, they want to pick up directly from that existing draft and finish it. Meanwhile, a colleague wants to generate a brand-new executive briefing deck from scratch. Which capabilities match each need?',
    promptFr:
      'Hier, un directeur de compte a commencé à rédiger un brief de renouvellement en plusieurs sections dans Agentforce Coworker puis s’est arrêté à mi-parcours. Aujourd’hui, il souhaite reprendre directement ce brouillon existant pour le terminer. Pendant ce temps, un collègue veut générer un tout nouveau support de briefing exécutif à partir de zéro. Quelles capacités correspondent à chaque besoin ?',
    options: [
      {
        id: 'a',
        textEn: 'Resume for continuing the existing draft in progress; Build for creating a brand-new deliverable from scratch.',
        textFr: 'Resume pour reprendre le brouillon existant en cours ; Build pour créer un tout nouveau livrable à partir de zéro.',
      },
      {
        id: 'b',
        textEn: 'Build for continuing the existing draft; Resume for exporting Salesforce permissions.',
        textFr: 'Build pour continuer le brouillon existant ; Resume pour exporter les permissions Salesforce.',
        whyWrongFr: 'Build crée de nouveaux contenus/livrables tandis que Resume permet de reprendre le fil d’une tâche ou d’un travail déjà commencé.',
        whyWrongEn: 'Build creates new deliverables; Resume picks up existing work in progress.',
      },
      {
        id: 'c',
        textEn: 'Search for continuing the draft; Act for generating a slide outline without saving.',
        textFr: 'Search pour continuer le brouillon ; Act pour générer un plan de présentation sans enregistrer.',
        whyWrongFr: 'Search localise de l’information existante et Act exécute des actions CRM structurées.',
        whyWrongEn: 'Search locates information and Act performs CRM record actions.',
      },
    ],
    correctOptionIds: ['a'],
    explanationFr:
      'Ne confondez pas Resume et Build : Resume = continuer/reprendre une tâche, recherche ou brouillon laissé en cours (mémoire de continuité). Build = créer un nouveau livrable structuré (brief, synthèse, document).',
    explanationEn:
      'Resume continues existing work in progress with preserved context; Build creates new deliverables from scratch.',
    examReflexFr: 'Vous voyez « reprendre un travail commencé hier » → Resume ; « créer un nouveau livrable » → Build.',
    resourceRefId: 'res-d4-docs',
    videoTimestamp: '13:45',
  },
  {
    id: 'aif-d4-03',
    domainId: 'dom-coworker',
    objective: 'Federated Search vs Data 360 Ingestion',
    type: 'single',
    selectCount: 1,
    difficulty: 'intermediate',
    promptEn:
      'A company wants Agentforce Coworker to query documents stored in an external repository without duplicating or copying those files into Salesforce storage, minimizing storage footprint and data-ingestion credit usage. Which retrieval pattern should they select?',
    promptFr:
      'Une entreprise veut qu’Agentforce Coworker interroge des documents stockés dans un référentiel externe sans dupliquer ni copier ces fichiers dans le stockage Salesforce, afin de limiter l’empreinte stockage et la consommation de crédits d’ingestion. Quel modèle de récupération doit-elle choisir ?',
    options: [
      {
        id: 'a',
        textEn: 'Federated Search, which searches content in place without copying data into Salesforce.',
        textFr: 'Federated Search, qui interroge le contenu à la source sans copier les données dans Salesforce.',
      },
      {
        id: 'b',
        textEn: 'Full Data 360 Ingestion, which copies and indexes every external file into Data 360 consumption tiers.',
        textFr: 'Ingestion complète Data 360, qui copie et indexe chaque fichier externe dans Data 360.',
        whyWrongFr: 'L’ingestion Data 360 copie/indexe les données et consomme des crédits Data 360 — exactement ce que l’entreprise cherche à éviter.',
        whyWrongEn: 'Data 360 Ingestion copies/indexes data and consumes credits, contrary to the requirement.',
      },
      {
        id: 'c',
        textEn: 'Manual file attachment inside every Salesforce User record.',
        textFr: 'L’ajout manuel des fichiers en pièce jointe sur chaque enregistrement User Salesforce.',
        whyWrongFr: 'Cette approche manuelle duplique massivement les fichiers et n’est pas exploitable par Coworker.',
        whyWrongEn: 'Manual attachments duplicate data and do not scale.',
      },
    ],
    correctOptionIds: ['a'],
    explanationFr:
      'Federated Search interroge les sources externes en place sans copie (zéro duplication, moindre empreinte crédits). À l’inverse, l’ingestion Data 360 copie et indexe les données (consommation de crédits) mais permet un enrichissement/harmonisation avancée.',
    explanationEn:
      'Federated Search queries external sources in place with no data copy; Data 360 Ingestion copies and indexes data while consuming Data 360 credits.',
    examReflexFr: 'Vous voyez « sans copier les données externes / éviter les crédits d’ingestion » → Federated Search.',
    resourceRefId: 'res-d4-docs',
    videoTimestamp: '14:20',
  },
  {
    id: 'aif-d4-04',
    domainId: 'dom-coworker',
    objective: 'Data 360 Ingestion Trade-off',
    type: 'single',
    selectCount: 1,
    difficulty: 'intermediate',
    promptEn:
      'A CIO decides to ingest unstructured product manuals and regional pricing PDFs into Data 360 so Agentforce Coworker can perform harmonized semantic retrieval across sources. What trade-off must the CIO budget for?',
    promptFr:
      'Un DSI décide d’ingérer des manuels produit non structurés et des PDF tarifaires régionaux dans Data 360 afin qu’Agentforce Coworker réalise une recherche sémantique harmonisée entre sources. Quelle contrepartie budgétaire doit-il anticiper ?',
    options: [
      {
        id: 'a',
        textEn: 'Data 360 Ingestion copies and indexes the content, which consumes Data 360 credits.',
        textFr: 'L’ingestion Data 360 copie et indexe le contenu, ce qui consomme des crédits Data 360.',
      },
      {
        id: 'b',
        textEn: 'Data 360 Ingestion disables Salesforce sharing rules for all ingested records.',
        textFr: 'L’ingestion Data 360 désactive les règles de partage Salesforce pour tous les enregistrements ingérés.',
        whyWrongFr: 'La gouvernance et le contrôle d’accès restent appliqués ; le compromis principal porte sur la copie/indexation et les crédits.',
        whyWrongEn: 'Access governance still applies; the trade-off is data copying/indexing and credit usage.',
      },
      {
        id: 'c',
        textEn: 'Data 360 Ingestion deletes the original PDFs from their source repositories.',
        textFr: 'L’ingestion Data 360 supprime les PDF originaux de leurs référentiels sources.',
        whyWrongFr: 'L’ingestion copie les documents pour les indexer, elle ne supprime jamais la source.',
        whyWrongEn: 'Ingestion copies source documents; it does not delete originals.',
      },
    ],
    correctOptionIds: ['a'],
    explanationFr:
      'Comparaison clé d’examen : Federated Search = sans copie en place ; Ingestion Data 360 = copie + indexation avec consommation de crédits Data 360.',
    explanationEn:
      'Data 360 Ingestion requires copying and indexing data, which consumes Data 360 credits—unlike in-place Federated Search.',
    examReflexFr: 'Vous voyez « Ingestion Data 360 » → Copie + indexation + consommation de crédits.',
    resourceRefId: 'res-d4-faq',
    videoTimestamp: '14:48',
  },
  {
    id: 'aif-d4-05',
    domainId: 'dom-coworker',
    objective: 'Inheritance of Salesforce Permissions',
    type: 'single',
    selectCount: 1,
    difficulty: 'foundational',
    promptEn:
      'Two sales reps use Agentforce Coworker to ask: "List the top 5 open Opportunities above $100k." Rep A owns EMEA accounts; Rep B owns APAC accounts, and Organization-Wide Defaults (OWD) on Opportunity are Private. What records does each rep see?',
    promptFr:
      'Deux commerciaux demandent à Agentforce Coworker : « Liste les 5 plus grandes Opportunités ouvertes supérieures à 100 k$ ». Le commercial A détient des comptes EMEA ; le commercial B détient des comptes APAC, et les paramètres OWD sur Opportunity sont Privés (Private). Quels enregistrements chaque commercial voit-il ?',
    options: [
      {
        id: 'a',
        textEn: 'Each rep sees only the Opportunities they are authorized to access under Salesforce sharing, CRUD, and FLS rules.',
        textFr: 'Chaque commercial voit uniquement les Opportunités auxquelles il est autorisé à accéder selon les règles de partage (sharing), CRUD et FLS de Salesforce.',
      },
      {
        id: 'b',
        textEn: 'Both reps see all global Opportunities because Coworker bypasses Private OWD.',
        textFr: 'Les deux commerciaux voient toutes les Opportunités mondiales car Coworker contourne l’OWD Private.',
        whyWrongFr: 'Coworker hérite strictement des permissions Salesforce de l’utilisateur connecté.',
        whyWrongEn: 'Coworker strictly inherits the logged-in user’s Salesforce permissions.',
      },
      {
        id: 'c',
        textEn: 'Only Rep A receives results because Coworker limits answers to one region per org.',
        textFr: 'Seul le commercial A reçoit des résultats car Coworker limite les réponses à une seule région par org.',
        whyWrongFr: 'Aucune limite régionale globale n’existe : chacun voit son périmètre autorisé.',
        whyWrongEn: 'There is no single-region org limitation; each user sees their own authorized scope.',
      },
    ],
    correctOptionIds: ['a'],
    explanationFr:
      'Agentforce Coworker hérite fidèlement du modèle de sécurité Salesforce : OWD, sharing rules, hiérarchie de rôles, CRUD et FLS sont respectés à la lettre.',
    explanationEn:
      'Agentforce Coworker inherits Salesforce’s security model (OWD, sharing rules, CRUD, FLS), so users never see records beyond their permissions.',
    examReflexFr: 'Vous voyez « OWD Private + deux commerciaux sur Coworker » → Chacun ne voit que ses propres enregistrements autorisés.',
    resourceRefId: 'res-d4-faq',
    videoTimestamp: '15:15',
  },
  {
    id: 'aif-d4-06',
    domainId: 'dom-coworker',
    objective: 'Agent Actions: All-or-Nothing & 4-Step Workflow',
    type: 'single',
    selectCount: 1,
    difficulty: 'tricky',
    promptEn:
      'A user asks Agentforce Coworker to update the Close Date on 10 Opportunities in a single bulk Agent Action request. Opportunity #7 fails a validation rule during execution. What happens according to the Agent Actions execution model?',
    promptFr:
      'Un utilisateur demande à Agentforce Coworker de mettre à jour la date de clôture de 10 Opportunités en une seule requête d’Agent Action. L’Opportunité n° 7 échoue à une règle de validation lors de l’exécution. Que se passe-t-il selon le modèle d’exécution des Agent Actions ?',
    options: [
      {
        id: 'a',
        textEn: 'The batch executes as all-or-nothing: none of the 10 Opportunities are partially committed if validation/execution fails.',
        textFr: 'Le lot s’exécute en tout-ou-rien (all-or-nothing) : aucune des 10 Opportunités n’est partiellement enregistrée en cas d’échec.',
      },
      {
        id: 'b',
        textEn: 'Opportunities 1–6 and 8–10 are updated while Opportunity #7 is deleted.',
        textFr: 'Les Opportunités 1–6 et 8–10 sont mises à jour tandis que l’Opportunité n° 7 est supprimée.',
        whyWrongFr: 'Les Agent Actions suivent une sémantique transactionnelle tout-ou-rien et ne suppriment jamais les enregistrements en erreur.',
        whyWrongEn: 'Agent Actions are all-or-nothing and never delete failing records.',
      },
      {
        id: 'c',
        textEn: 'Coworker automatically disables the failing validation rule to complete the update.',
        textFr: 'Coworker désactive automatiquement la règle de validation en échec pour terminer la mise à jour.',
        whyWrongFr: 'Coworker ne modifie ni ne contourne jamais les règles de validation métier.',
        whyWrongEn: 'Coworker never disables or bypasses Salesforce validation rules.',
      },
    ],
    correctOptionIds: ['a'],
    explanationFr:
      'Les Agent Actions fonctionnent en mode tout-ou-rien (all-or-nothing) avec un workflow en 4 étapes : proposition de l’action → prévisualisation/revue → confirmation explicite de l’utilisateur → exécution transactionnelle.',
    explanationEn:
      'Agent Actions operate with all-or-nothing atomicity following the 4-step workflow: propose, preview/review, confirm, and execute.',
    examReflexFr: 'Vous voyez « 1 record échoue dans une Agent Action groupée » → Tout-ou-rien (rollback complet du lot).',
    resourceRefId: 'res-d4-docs',
    videoTimestamp: '15:48',
  },
  {
    id: 'aif-d4-07',
    domainId: 'dom-coworker',
    objective: 'Agent Actions: 15-Record Limit',
    type: 'single',
    selectCount: 1,
    difficulty: 'tricky',
    promptEn:
      'A sales operations lead asks Agentforce Coworker to update the Stage of 40 Opportunities at once using a single Agent Action. What constraint prevents completing all 40 in one batch?',
    promptFr:
      'Un responsable Sales Ops demande à Agentforce Coworker de mettre à jour le Stage de 40 Opportunités d’un seul coup via une seule Agent Action. Quelle limite empêche d’exécuter les 40 en un seul lot ?',
    options: [
      {
        id: 'a',
        textEn: 'Agent Actions are capped at 15 records per batch request.',
        textFr: 'Les Agent Actions sont plafonnées à 15 enregistrements (records) par requête/lot.',
      },
      {
        id: 'b',
        textEn: 'Agent Actions can only update 1 record per week per user.',
        textFr: 'Les Agent Actions ne peuvent mettre à jour qu’un seul enregistrement par semaine et par utilisateur.',
        whyWrongFr: 'La limite documentée est de 15 records par action, pas 1 par semaine.',
        whyWrongEn: 'The limit is 15 records per batch, not 1 per week.',
      },
      {
        id: 'c',
        textEn: 'Agent Actions cannot update standard Opportunity fields.',
        textFr: 'Les Agent Actions ne peuvent pas mettre à jour les champs standards d’Opportunity.',
        whyWrongFr: 'Coworker peut mettre à jour des champs standards autorisés, dans la limite de 15 enregistrements.',
        whyWrongEn: 'Coworker can update permitted standard fields up to the 15-record limit.',
      },
    ],
    correctOptionIds: ['a'],
    explanationFr:
      'Chiffre clé à connaître pour l’examen : une Agent Action Coworker est limitée à **15 enregistrements maximum** par exécution (au-delà, il faut découper ou utiliser un outil batch/Flow/API).',
    explanationEn:
      'Key exam limit: Agentforce Coworker Agent Actions support up to 15 records per execution batch.',
    examReflexFr: 'Vous voyez « mettre à jour 20/40/100 records via Agent Action » → Limite de 15 records par lot.',
    resourceRefId: 'res-d4-docs',
    videoTimestamp: '16:12',
  },
  {
    id: 'aif-d4-08',
    domainId: 'dom-coworker',
    objective: 'Permission Sets & No Automatic Access on Enablement',
    type: 'single',
    selectCount: 1,
    difficulty: 'tricky',
    promptEn:
      'An administrator flips the master toggle to enable Agentforce Coworker in a production org, then immediately logs in as a standard sales rep and notices the rep has NO access to Coworker. Why, and what must the admin assign?',
    promptFr:
      'Un administrateur active l’interrupteur principal d’Agentforce Coworker en production, puis se connecte immédiatement en tant que commercial standard et constate que ce dernier n’a AUCUN accès à Coworker. Pourquoi, et que doit attribuer l’administrateur ?',
    options: [
      {
        id: 'a',
        textEn: 'Enabling Coworker grants zero automatic access; the admin must explicitly assign the appropriate permission set (Agentforce Coworker Admin, User, or unmetered variant).',
        textFr: 'L’activation de Coworker n’accorde aucun accès automatique ; l’admin doit explicitement attribuer le permission set approprié (Agentforce Coworker Admin, User ou la variante unmetered).',
      },
      {
        id: 'b',
        textEn: 'Salesforce requires waiting 7 business days before users receive automatic access.',
        textFr: 'Salesforce impose un délai de 7 jours ouvrés avant d’ouvrir automatiquement l’accès aux utilisateurs.',
        whyWrongFr: 'Il n’y a aucun délai d’attente magique : l’accès est bloqué par défaut tant qu’un permission set n’est pas assigné.',
        whyWrongEn: 'There is no waiting period; access requires explicit permission set assignment.',
      },
      {
        id: 'c',
        textEn: 'Standard sales reps must first install the Slack Code CLI locally.',
        textFr: 'Les commerciaux standards doivent d’abord installer la CLI Slack Code en local.',
        whyWrongFr: 'Slack Code n’a aucun lien avec l’attribution des droits Agentforce Coworker.',
        whyWrongEn: 'Slack Code CLI is unrelated to Coworker access.',
      },
    ],
    correctOptionIds: ['a'],
    explanationFr:
      'Règle d’or Coworker : **l’activation ne donne aucun accès automatique**. Il faut attribuer explicitement les permission sets dédiés : `Agentforce Coworker Admin` (configuration/gouvernance), `Agentforce Coworker User` (utilisation standard) ou la variante `unmetered` selon les licences.',
    explanationEn:
      'Enabling Agentforce Coworker grants no automatic access. Admins must explicitly assign permission sets such as Agentforce Coworker Admin, Agentforce Coworker User, or the unmetered variant.',
    examReflexFr: 'Vous voyez « Coworker activé mais personne n’y a accès » → Aucun accès automatique → Assigner les Permission Sets.',
    resourceRefId: 'res-d4-quickstart',
    videoTimestamp: '16:40',
  },
  // Pilot (unscored) question for Domain 4
  {
    id: 'aif-d4-p1',
    domainId: 'dom-coworker',
    objective: 'Pilot — Coworker Admin vs User Permission Set',
    type: 'single',
    selectCount: 1,
    difficulty: 'intermediate',
    promptEn:
      '[Pilot] An IT Director wants 3 platform specialists to configure Coworker data sources and guardrails, while 200 sales reps should only search, ask, and run permitted actions. How should permission sets be assigned?',
    promptFr:
      '[Pilote] Un directeur IT souhaite que 3 spécialistes plateforme configurent les sources de données et garde-fous de Coworker, tandis que 200 commerciaux doivent uniquement rechercher, interroger et exécuter les actions autorisées. Comment attribuer les permission sets ?',
    options: [
      {
        id: 'a',
        textEn: 'Assign Agentforce Coworker Admin to the 3 specialists and Agentforce Coworker User (or unmetered variant per license) to the 200 reps.',
        textFr: 'Attribuer Agentforce Coworker Admin aux 3 spécialistes et Agentforce Coworker User (ou la variante unmetered selon licence) aux 200 commerciaux.',
      },
      {
        id: 'b',
        textEn: 'Assign Agentforce Coworker Admin to all 203 users to simplify management.',
        textFr: 'Attribuer Agentforce Coworker Admin aux 203 utilisateurs pour simplifier la gestion.',
        whyWrongFr: 'Accorder le permission set Admin aux 200 commerciaux viole le principe du moindre privilège.',
        whyWrongEn: 'Assigning Admin permissions to end users violates least privilege.',
      },
      {
        id: 'c',
        textEn: 'Do not assign any permission sets so Salesforce decides dynamically.',
        textFr: 'N’attribuer aucun permission set afin que Salesforce décide dynamiquement.',
        whyWrongFr: 'Sans permission set assigné, personne ne bénéficie d’un accès automatique.',
        whyWrongEn: 'Without permission sets, nobody gets access.',
      },
    ],
    correctOptionIds: ['a'],
    explanationFr:
      'Séparez strictement les responsabilités : `Agentforce Coworker Admin` pour les administrateurs/configurateurs et `Agentforce Coworker User` (ou `unmetered`) pour les utilisateurs finaux.',
    explanationEn:
      'Apply least privilege by assigning Agentforce Coworker Admin only to configurators and User/unmetered sets to end users.',
    examReflexFr: 'Vous voyez « configurateurs vs utilisateurs finaux Coworker » → Admin vs User (ou unmetered).',
    resourceRefId: 'res-d4-faq',
    videoTimestamp: '16:52',
    isUnscoredPilot: true,
  },
];
