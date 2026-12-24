import type { ExamQuestion } from '../../../types/exam';

export const domain1HeadlessQuestions: ExamQuestion[] = [
  {
    id: 'aif-d1-01',
    domainId: 'dom-aiforce-headless',
    objective: '4 Pillars: Instruct, Connect, Describe, Display',
    type: 'single',
    selectCount: 1,
    difficulty: 'foundational',
    promptEn:
      'An architecture team is migrating internal workflows to Salesforce AIforce. They want an external AI assistant to retrieve live Case data, understand the organization’s custom objects and picklist meanings, follow repeatable business steps, and render interactive approval cards directly inside Slack. Which mapping correctly pairs each need with the four Headless Toolkit pillars?',
    promptFr:
      'Une équipe d’architecture migre des flux internes vers Salesforce AIforce. Elle souhaite qu’un assistant IA externe récupère des données Case en temps réel, comprenne les objets personnalisés et la signification des listes de sélection, suive des étapes métier reproductibles et affiche des cartes d’approbation interactives directement dans Slack. Quelle association correspond correctement aux 4 briques du Headless Toolkit ?',
    options: [
      {
        id: 'a',
        textEn: 'Connect (live data), Describe (metadata meaning), Instruct (repeatable steps), Display (interactive cards).',
        textFr: 'Connect (données en temps réel), Describe (sens des métadonnées), Instruct (étapes reproductibles), Display (cartes interactives).',
      },
      {
        id: 'b',
        textEn: 'Describe (live data), Connect (interactive cards), Display (metadata meaning), Instruct (OAuth authentication).',
        textFr: 'Describe (données en temps réel), Connect (cartes interactives), Display (sens des métadonnées), Instruct (authentification OAuth).',
        whyWrongFr: 'Describe concerne la sémantique/métadonnées (pas le transport temps réel), Display gère le rendu UI et Instruct gère les méthodes/Skills, pas OAuth.',
        whyWrongEn: 'Describe handles metadata semantics, Display renders UI, and Instruct delivers reusable Skills/methods rather than OAuth.',
      },
      {
        id: 'c',
        textEn: 'Instruct (live data), Display (metadata meaning), Connect (repeatable steps), Describe (interactive cards).',
        textFr: 'Instruct (données en temps réel), Display (sens des métadonnées), Connect (étapes reproductibles), Describe (cartes interactives).',
        whyWrongFr: 'Les rôles des quatre briques sont inversés : Connect expose les outils/données (MCP/API/CLI), tandis que Instruct fournit les instructions métier (Skills).',
        whyWrongEn: 'The four pillars are swapped: Connect provides live tool/data access (MCP/API/CLI) and Instruct supplies reusable guidance (Skills).',
      },
    ],
    correctOptionIds: ['a'],
    explanationFr:
      'Le Salesforce Headless Toolkit repose sur 4 piliers complémentaires : Connect (accès aux données/actions via MCP, API, CLI), Describe (compréhension des métadonnées, schémas et objets métier), Instruct (méthodes et procédures via AI Skills) et Display (expérience utilisateur rendue via HXL sur n’importe quel canal).',
    explanationEn:
      'The Salesforce Headless Toolkit organizes capabilities into four pillars: Connect (live tool/data access via MCP, API, CLI), Describe (metadata and schema understanding), Instruct (repeatable methods via AI Skills), and Display (consistent UI rendering via HXL).',
    examReflexFr: 'Vous voyez « données temps réel + métadonnées + procédures + cartes UI » → Connect / Describe / Instruct / Display.',
    resourceRefId: 'res-d1-toolkit',
    videoTimestamp: '01:05',
  },
  {
    id: 'aif-d1-02',
    domainId: 'dom-aiforce-headless',
    objective: 'Metadata Grounding vs Data Access',
    type: 'single',
    selectCount: 1,
    difficulty: 'intermediate',
    promptEn:
      'A developer connects an AI agent to Salesforce using the hosted MCP Server, and the agent can query records. However, the agent repeatedly invents non-existent API field names when building queries for a custom object called Renewal_Plan__c. What core concept explains what is missing or underutilized?',
    promptFr:
      'Un développeur connecte un agent IA à Salesforce via le serveur MCP hébergé et l’agent peut interroger des enregistrements. Cependant, l’agent invente régulièrement des noms de champs API inexistants pour un objet personnalisé nommé Renewal_Plan__c. Quel concept clé explique ce qui manque ou est sous-exploité ?',
    options: [
      {
        id: 'a',
        textEn: 'Metadata Grounding, which supplies the actual org schema, field labels, relationships, and picklist definitions so the agent acts accurately.',
        textFr: 'Metadata Grounding, qui fournit le schéma réel de l’org, les libellés de champs, relations et listes de sélection afin que l’agent agisse avec précision.',
      },
      {
        id: 'b',
        textEn: 'Access Ceiling expansion, which automatically grants Modify All Data to prevent hallucinated field names.',
        textFr: 'L’élargissement de l’Access Ceiling, qui accorde automatiquement Modify All Data pour éviter les champs inventés.',
        whyWrongFr: 'L’Access Ceiling définit le maximum de droits autorisés à l’utilisateur ; augmenter les permissions ne donne pas la structure du schéma et violerait le moindre privilège.',
        whyWrongEn: 'Access Ceiling caps effective permissions; broadening privileges does not teach schema names and violates least privilege.',
      },
      {
        id: 'c',
        textEn: 'Headless Experience Layer (HXL) caching, which compiles custom objects into static HTML forms.',
        textFr: 'Le cache de la Headless Experience Layer (HXL), qui compile les objets personnalisés en formulaires HTML statiques.',
        whyWrongFr: 'HXL concerne l’affichage cross-canaux (Display) et ne résout pas la découverte des schémas/métadonnées backend.',
        whyWrongEn: 'HXL handles cross-channel UI rendering (Display), not backend schema discovery.',
      },
    ],
    correctOptionIds: ['a'],
    explanationFr:
      'Avoir un accès (Connect) ne suffit pas si l’agent ignore la structure exacte de l’org. Le Metadata Grounding ancre les réponses et requêtes de l’agent sur les vraies métadonnées Salesforce (noms API, relations, types de champs, validation rules) plutôt que sur des suppositions.',
    explanationEn:
      'Live connectivity does not guarantee schema accuracy. Metadata Grounding anchors the agent in the org’s real metadata (API names, relationships, picklists, descriptions), distinguishing schema understanding from permission-based data access.',
    examReflexFr: 'Vous voyez « l’agent a accès mais invente des champs / ignore les objets custom » → Metadata Grounding (problème Describe, pas problème de droits).',
    resourceRefId: 'res-d1-data',
    videoTimestamp: '02:18',
  },
  {
    id: 'aif-d1-03',
    domainId: 'dom-aiforce-headless',
    objective: 'Agentic Identity (3 layers)',
    type: 'single',
    selectCount: 1,
    difficulty: 'intermediate',
    promptEn:
      'A CISO reviews a deployment where third-party AI agents invoke Salesforce actions on behalf of enterprise employees. The CISO asks how Salesforce verifies who the agent is, which user it represents, and which actions are authorized at runtime. Which architecture answers this requirement?',
    promptFr:
      'Un RSSI (CISO) examine un déploiement où des agents IA tiers invoquent des actions Salesforce au nom des collaborateurs. Il demande comment Salesforce vérifie l’identité de l’agent, quel utilisateur il représente et quelles actions sont autorisées à l’exécution. Quelle architecture répond à ce besoin ?',
    options: [
      {
        id: 'a',
        textEn: 'A shared integration user password stored in an environment variable for all agents.',
        textFr: 'Un mot de passe d’utilisateur d’intégration partagé stocké dans une variable d’environnement pour tous les agents.',
        whyWrongFr: 'Un compte partagé supprime la traçabilité par utilisateur, contourne le modèle de droits individuels et représente un risque majeur de sécurité.',
        whyWrongEn: 'Shared credentials eliminate per-user auditability and bypass individual Salesforce access controls.',
      },
      {
        id: 'b',
        textEn: 'Agentic Identity across three layers: agent authentication/identity, user context delegation, and least-privilege runtime authorization.',
        textFr: 'Agentic Identity en trois couches : authentification/identité de l’agent, délégation du contexte utilisateur et autorisation au moindre privilège à l’exécution.',
      },
      {
        id: 'c',
        textEn: 'Public Guest User access combined with a client-side system prompt instructing the model not to share sensitive records.',
        textFr: 'Un accès Guest User public combiné à un prompt système côté client demandant au modèle de ne pas partager de données sensibles.',
        whyWrongFr: 'Un prompt système n’est jamais une barrière de sécurité : l’autorisation doit être imposée par la plateforme côté serveur.',
        whyWrongEn: 'System prompts are never security boundaries; authorization must be enforced deterministically by the platform.',
      },
    ],
    correctOptionIds: ['b'],
    explanationFr:
      'Agentic Identity structure la confiance autour de 3 couches : (1) qui est l’agent appelant (authentification et identité dédiée), (2) pour quel utilisateur humain il agit (contexte/délégation), et (3) ce qu’il est autorisé à faire en temps réel (scopes + droits Salesforce).',
    explanationEn:
      'Agentic Identity establishes trust across three layers: authenticating the agent itself, binding the acting human user’s context, and enforcing least-privilege runtime authorization.',
    examReflexFr: 'Vous voyez « vérifier qui est l’agent + pour qui il agit + ce qu’il peut faire » → Agentic Identity (3 couches).',
    resourceRefId: 'res-d1-identity',
    videoTimestamp: '03:15',
  },
  {
    id: 'aif-d1-04',
    domainId: 'dom-aiforce-headless',
    objective: 'Effective Access: Scope vs Access Ceiling',
    type: 'single',
    selectCount: 1,
    difficulty: 'tricky',
    promptEn:
      'An Account Executive (Read/Write on Opportunities) and a Sales Intern (Read-only on Opportunities) both interact with the same Salesforce MCP-powered agent whose configured Scope allows reading and updating Opportunities. What occurs when the Sales Intern asks the agent to change an Opportunity Close Date?',
    promptFr:
      'Un Account Executive (Lecture/Écriture sur les Opportunités) et un stagiaire commercial (Lecture seule sur les Opportunités) interagissent avec le même agent MCP Salesforce dont le Scope autorise la lecture et la mise à jour des Opportunités. Que se passe-t-il lorsque le stagiaire demande à l’agent de modifier la date de clôture d’une Opportunité ?',
    options: [
      {
        id: 'a',
        textEn: 'The update is denied because effective access is the intersection of the agent’s Scope and the user’s Salesforce Access Ceiling.',
        textFr: 'La mise à jour est refusée car l’accès effectif est l’intersection entre le Scope de l’agent et l’Access Ceiling Salesforce de l’utilisateur.',
      },
      {
        id: 'b',
        textEn: 'The update succeeds because the MCP Scope was approved by an administrator for that agent.',
        textFr: 'La mise à jour réussit car le Scope MCP a été approuvé par un administrateur pour cet agent.',
        whyWrongFr: 'Le Scope de l’agent borne ce que l’agent peut tenter, mais il ne peut jamais dépasser les permissions réelles de l’utilisateur.',
        whyWrongEn: 'An agent’s Scope never elevates privileges above the human user’s own Salesforce permissions.',
      },
      {
        id: 'c',
        textEn: 'The update executes under the Account Executive’s profile because both belong to the same Sales role hierarchy.',
        textFr: 'La mise à jour s’exécute sous le profil de l’Account Executive car ils appartiennent à la même hiérarchie de rôles commerciale.',
        whyWrongFr: 'La hiérarchie de rôles ne transfère jamais les permissions objet/champ (CRUD/FLS) d’un collègue à un stagiaire.',
        whyWrongEn: 'Role hierarchy does not grant object/field edit permissions from another user.',
      },
    ],
    correctOptionIds: ['a'],
    explanationFr:
      'Règle d’or de sécurité AIforce : Accès effectif = Scope de l’agent ∩ Access Ceiling de l’utilisateur. Même si l’agent dispose du droit d’écriture dans son Scope, il est bloqué dès que l’utilisateur (ici le stagiaire) ne dispose pas de ce droit dans Salesforce.',
    explanationEn:
      'Effective access is always the intersection of the agent’s Scope and the user’s Access Ceiling. Because the intern only has Read access on Opportunity, the write action is blocked.',
    examReflexFr: 'Vous voyez « même agent + AE vs stagiaire » → Intersection Scope ∩ Access Ceiling (aucune élévation de privilèges).',
    resourceRefId: 'res-d1-secure',
    videoTimestamp: '03:48',
  },
  {
    id: 'aif-d1-05',
    domainId: 'dom-aiforce-headless',
    objective: 'Effective Access: Narrow Scope Scenario',
    type: 'single',
    selectCount: 1,
    difficulty: 'tricky',
    promptEn:
      'A VP of Sales has Read/Write/Delete permissions on all Accounts in Salesforce. They use a forecasting assistant configured with a read-only MCP Scope (Dispatch Read-Only). The VP asks the assistant to delete a duplicate Account. What happens?',
    promptFr:
      'Un VP Sales possède les droits Lecture/Écriture/Suppression sur tous les Comptes dans Salesforce. Il utilise un assistant de prévision configuré avec un Scope MCP en lecture seule (Dispatch Read-Only). Il demande à l’assistant de supprimer un Compte en doublon. Que se passe-t-il ?',
    options: [
      {
        id: 'a',
        textEn: 'The Account is deleted because the VP’s Access Ceiling permits Delete.',
        textFr: 'Le Compte est supprimé car l’Access Ceiling du VP autorise la suppression.',
        whyWrongFr: 'Même un utilisateur disposant des droits complets est restreint par le Scope plus étroit de l’agent.',
        whyWrongEn: 'Even high-privilege users are restricted by a narrower agent Scope.',
      },
      {
        id: 'b',
        textEn: 'The action is blocked because the agent’s narrow Scope restricts what it can perform even for a privileged user.',
        textFr: 'L’action est bloquée car le Scope restreint de l’agent limite ce qu’il peut exécuter même pour un utilisateur privilégié.',
      },
      {
        id: 'c',
        textEn: 'Salesforce automatically converts the delete request into an Account merge inside Data 360.',
        textFr: 'Salesforce convertit automatiquement la demande de suppression en fusion de comptes dans Data 360.',
        whyWrongFr: 'Une opération de suppression refusée n’est jamais silencieusement transformée en fusion Data 360.',
        whyWrongEn: 'Denied delete actions are never silently turned into Data 360 merges.',
      },
    ],
    correctOptionIds: ['b'],
    explanationFr:
      'La règle Scope ∩ Access Ceiling fonctionne dans les deux sens ! Un Scope trop restreint limite même un VP ou un Admin. Pour un assistant de lecture/analyse, utiliser un Scope lecture seule empêche toute modification accidentelle.',
    explanationEn:
      'Scope ∩ Access Ceiling works both ways: a narrow agent Scope prevents write or delete operations even when invoked by a user with full Salesforce privileges.',
    examReflexFr: 'Vous voyez « utilisateur Admin/VP + agent en lecture seule » → Refus car limité par le Scope de l’agent.',
    resourceRefId: 'res-d1-secure',
    videoTimestamp: '04:05',
  },
  {
    id: 'aif-d1-06',
    domainId: 'dom-aiforce-headless',
    objective: 'Headless Experience Layer (HXL)',
    type: 'single',
    selectCount: 1,
    difficulty: 'foundational',
    promptEn:
      'A company wants its Opportunity summary card and approval controls to render consistently across Slack, an external AI IDE, and a partner web portal without rebuilding bespoke front-end layouts for each channel. Which Salesforce capability directly addresses this "define once, display everywhere" requirement?',
    promptFr:
      'Une entreprise veut que sa carte de synthèse d’Opportunité et ses boutons d’approbation s’affichent de façon cohérente dans Slack, un IDE IA externe et un portail web partenaire sans reconstruire une interface spécifique pour chaque canal. Quelle capacité Salesforce répond directement au besoin « définir une fois, afficher partout » ?',
    options: [
      {
        id: 'a',
        textEn: 'Headless Experience Layer (HXL), which decouples UI definitions from target channels so surfaces render consistently across hosts.',
        textFr: 'Headless Experience Layer (HXL), qui découple la définition de l’UI des canaux cibles afin de l’afficher de manière cohérente partout.',
      },
      {
        id: 'b',
        textEn: 'Standard MCP Server Discover tool, which replaces front-end rendering with raw JSON payloads.',
        textFr: 'L’outil Discover du serveur MCP standard, qui remplace le rendu front-end par du JSON brut.',
        whyWrongFr: 'Discover sert à recenser les objets/capacités disponibles, pas à définir ni afficher des composants d’interface.',
        whyWrongEn: 'Discover lists available objects/capabilities rather than defining or rendering UI components.',
      },
      {
        id: 'c',
        textEn: 'Federated Search indexing, which embeds Lightning pages inside PDF exports.',
        textFr: 'L’indexation Federated Search, qui embarque des pages Lightning dans des exports PDF.',
        whyWrongFr: 'Federated Search concerne la recherche de contenu externe sans copie de données, pas le rendu UI cross-canaux.',
        whyWrongEn: 'Federated Search retrieves external content in place without rendering cross-channel UI.',
      },
    ],
    correctOptionIds: ['a'],
    explanationFr:
      'La Headless Experience Layer (HXL) incarne le pilier Display : vous définissez la structure et les interactions d’un composant une seule fois, et les canaux compatibles (Slack, apps externes, agents) l’adaptent nativement.',
    explanationEn:
      'Headless Experience Layer (HXL) fulfills the Display pillar: define structured UI experiences once and render them consistently across supported host channels.',
    examReflexFr: 'Vous voyez « définir une fois, afficher partout / rendu multi-canaux » → Headless Experience Layer (HXL).',
    resourceRefId: 'res-d1-hxl-module',
    videoTimestamp: '04:40',
  },
  {
    id: 'aif-d1-07',
    domainId: 'dom-aiforce-headless',
    objective: 'Standard vs Custom MCP Server',
    type: 'single',
    selectCount: 1,
    difficulty: 'intermediate',
    promptEn:
      'A team needs external AI clients to perform standard CRM discovery, metadata inspection, and record queries on Salesforce right away. Later, they also plan to expose a proprietary multi-step pricing calculation built in Apex that must be surfaced as a dedicated callable tool. How should they compare Standard vs. Custom MCP Servers?',
    promptFr:
      'Une équipe souhaite que des clients IA externes effectuent immédiatement de la découverte CRM standard, l’inspection des métadonnées et des requêtes Salesforce. Plus tard, elle prévoit d’exposer un calcul tarifaire propriétaire développé en Apex comme un outil dédié. Comment distinguer le serveur MCP Standard d’un serveur MCP Custom ?',
    options: [
      {
        id: 'a',
        textEn: 'Use the Standard Salesforce-hosted MCP Server for out-of-the-box CRM tools, and a Custom MCP Server to expose tailored business tools such as proprietary pricing logic.',
        textFr: 'Utiliser le serveur MCP Standard hébergé par Salesforce pour les outils CRM prêts à l’emploi, et un serveur MCP Custom pour exposer des outils métier spécifiques comme le calcul tarifaire propriétaire.',
      },
      {
        id: 'b',
        textEn: 'Use a Custom MCP Server for all basic SOQL queries because the Standard MCP Server cannot read standard objects.',
        textFr: 'Utiliser un serveur MCP Custom pour toutes les requêtes SOQL simples car le serveur MCP Standard ne peut pas lire les objets standards.',
        whyWrongFr: 'Le serveur MCP Standard hébergé couvre précisément les opérations CRM courantes sans développement spécifique.',
        whyWrongEn: 'The Standard Salesforce-hosted MCP Server supports common CRM discovery, metadata, and record operations out of the box.',
      },
      {
        id: 'c',
        textEn: 'Use the Standard MCP Server exclusively, because Custom MCP Servers are prohibited from calling Apex or Flow.',
        textFr: 'Utiliser exclusivement le serveur MCP Standard car les serveurs Custom ne peuvent pas exposer d’Apex ni de Flow.',
        whyWrongFr: 'L’intérêt d’un serveur Custom est justement de publier une surface d’outils sur mesure encapsulant votre logique métier.',
        whyWrongEn: 'Custom MCP Servers exist specifically to wrap tailored business capabilities into dedicated MCP tools.',
      },
    ],
    correctOptionIds: ['a'],
    explanationFr:
      'Le serveur MCP Standard (hébergé par Salesforce) offre immédiatement les outils génériques (Discover, Describe, Dispatch, etc.) gouvernés par la plateforme. Un serveur MCP Custom est pertinent dès qu’il faut exposer des outils spécialisés ou une logique métier propre.',
    explanationEn:
      'Start with the Standard Salesforce-hosted MCP Server for governed, out-of-the-box CRM capabilities, and build or host a Custom MCP Server when you need curated tools encapsulating proprietary business logic.',
    examReflexFr: 'Vous voyez « outils CRM standards prêts à l’emploi vs outil métier/Apex sur mesure » → Standard MCP vs Custom MCP.',
    resourceRefId: 'res-d1-mcp',
    videoTimestamp: '05:12',
  },
  {
    id: 'aif-d1-08',
    domainId: 'dom-aiforce-headless',
    objective: '5 MCP Tools: Discover, Describe, Dispatch, Dispatch Read-Only, Display',
    type: 'single',
    selectCount: 1,
    difficulty: 'intermediate',
    promptEn:
      'Before updating a record in an unfamiliar Salesforce org, an AI agent must first list which objects and capabilities exist, and then inspect the required fields and picklist values of the target object. Which sequence of Salesforce MCP tools should it invoke first?',
    promptFr:
      'Avant de mettre à jour un enregistrement dans une org Salesforce inconnue, un agent IA doit d’abord lister les objets et capacités disponibles, puis inspecter les champs obligatoires et valeurs de listes de sélection de l’objet cible. Quelle séquence d’outils MCP Salesforce doit-il invoquer en premier ?',
    options: [
      {
        id: 'a',
        textEn: 'Display, then Dispatch.',
        textFr: 'Display, puis Dispatch.',
        whyWrongFr: 'Display sert à rendre l’UI et Dispatch exécute une action/requête : l’agent n’a pas encore découvert ni décrit le schéma.',
        whyWrongEn: 'Display renders UI and Dispatch executes actions/queries; neither discovers or inspects unknown metadata first.',
      },
      {
        id: 'b',
        textEn: 'Discover, then Describe.',
        textFr: 'Discover, puis Describe.',
      },
      {
        id: 'c',
        textEn: 'Dispatch Read-Only, then Display.',
        textFr: 'Dispatch Read-Only, puis Display.',
        whyWrongFr: 'Dispatch Read-Only exécute des requêtes de lecture, mais il faut d’abord identifier ce qui existe (Discover) et son schéma (Describe).',
        whyWrongEn: 'Dispatch Read-Only runs read operations; it comes after Discover and Describe.',
      },
    ],
    correctOptionIds: ['b'],
    explanationFr:
      'Les 5 outils du serveur MCP Salesforce suivent une progression logique : Discover (trouver les objets/actions disponibles), Describe (inspecter schémas et champs), Dispatch Read-Only (lire sans modifier), Dispatch (exécuter des actions avec écriture potentielle) et Display (afficher une vue/carte via HXL).',
    explanationEn:
      'The five Salesforce MCP tools work sequentially: Discover (find available capabilities/objects), Describe (inspect metadata and required fields), Dispatch Read-Only (safe reads), Dispatch (actions including writes), and Display (render UI).',
    examReflexFr: 'Vous voyez « trouver ce qui existe » → Discover ; « inspecter champs/schéma » → Describe.',
    resourceRefId: 'res-d1-mcp-ref',
    videoTimestamp: '05:45',
  },
  {
    id: 'aif-d1-09',
    domainId: 'dom-aiforce-headless',
    objective: '5 MCP Tools: Dispatch vs Dispatch Read-Only',
    type: 'single',
    selectCount: 1,
    difficulty: 'tricky',
    promptEn:
      'A financial compliance team deploys an executive briefing agent connected to the Salesforce-hosted MCP Server. The agent must query open Renewal Opportunities and generate summaries, but under no circumstances may it create, modify, or delete records. Which tool configuration should the admin enable?',
    promptFr:
      'Une équipe conformité financière déploie un agent de briefing exécutif connecté au serveur MCP hébergé par Salesforce. L’agent doit interroger les Opportunités de renouvellement ouvertes et produire des synthèses, mais ne doit en aucun cas créer, modifier ou supprimer d’enregistrements. Quel outil l’administrateur doit-il activer ?',
    options: [
      {
        id: 'a',
        textEn: 'Dispatch, because all MCP write operations are automatically rolled back for executive users.',
        textFr: 'Dispatch, car toutes les opérations d’écriture MCP sont automatiquement annulées pour les dirigeants.',
        whyWrongFr: 'Dispatch permet l’exécution d’opérations mutantes (si l’utilisateur en a le droit) et n’annule pas les écritures automatiquement.',
        whyWrongEn: 'Dispatch allows mutating actions permitted by the user and does not auto-rollback writes.',
      },
      {
        id: 'b',
        textEn: 'Dispatch Read-Only, restricting the agent surface strictly to non-mutating read and query operations.',
        textFr: 'Dispatch Read-Only, afin de restreindre strictement la surface de l’agent aux opérations de lecture sans modification.',
      },
      {
        id: 'c',
        textEn: 'Display, because Display blocks all SOQL queries on Opportunity records.',
        textFr: 'Display, car Display bloque toutes les requêtes SOQL sur les enregistrements Opportunity.',
        whyWrongFr: 'Display sert au rendu d’interfaces, pas à l’exécution sécurisée de requêtes en lecture seule.',
        whyWrongEn: 'Display handles UI rendering, not read-only query execution.',
      },
    ],
    correctOptionIds: ['b'],
    explanationFr:
      'Dispatch Read-Only offre un garde-fou clair : l’agent peut interroger et lire les données autorisées sans exposer de capacité d’écriture, de mise à jour ou de suppression.',
    explanationEn:
      'Dispatch Read-Only enforces a non-mutating execution surface, allowing queries and reads while eliminating accidental or unauthorized record modifications.',
    examReflexFr: 'Vous voyez « interroger/lire sans aucun droit d’écriture ou suppression » → Dispatch Read-Only.',
    resourceRefId: 'res-d1-mcp-ref',
    videoTimestamp: '06:00',
  },
  {
    id: 'aif-d1-10',
    domainId: 'dom-aiforce-headless',
    objective: 'Choosing MCP vs API vs CLI vs Skills',
    type: 'single',
    selectCount: 1,
    difficulty: 'intermediate',
    promptEn:
      'A solutions architect is designing a deterministic, high-volume nightly batch integration that synchronizes 500,000 ERP invoices into Salesforce with strict retry logic and zero LLM reasoning required. Which integration mechanism is the best fit?',
    promptFr:
      'Un architecte solution conçoit une intégration batch nocturne déterministe à fort volume synchronisant 500 000 factures ERP vers Salesforce avec une gestion stricte des reprises et sans aucun raisonnement LLM nécessaire. Quel mécanisme d’intégration est le plus adapté ?',
    options: [
      {
        id: 'a',
        textEn: 'Salesforce APIs (e.g., Bulk/REST), because deterministic high-volume system-to-system jobs do not benefit from agentic MCP orchestration.',
        textFr: 'Les API Salesforce (ex. Bulk/REST), car les traitements batch déterministes à fort volume n’ont pas besoin d’orchestration agentique MCP.',
      },
      {
        id: 'b',
        textEn: 'AI Skills, because markdown instruction files automatically process 500,000 invoices faster than APIs.',
        textFr: 'Les AI Skills, car les fichiers d’instructions Markdown traitent automatiquement 500 000 factures plus vite que les API.',
        whyWrongFr: 'Un Skill est une méthode/procédure pour guider un agent IA, pas un moteur ETL à fort volume.',
        whyWrongEn: 'AI Skills guide agent behavior; they are not high-volume ETL execution engines.',
      },
      {
        id: 'c',
        textEn: 'Interactive MCP Display cards inside Slack, triggered record by record.',
        textFr: 'Des cartes interactives MCP Display dans Slack, déclenchées enregistrement par enregistrement.',
        whyWrongFr: 'Display est conçu pour l’interaction humaine dans un canal, absolument pas pour un batch de 500 000 enregistrements.',
        whyWrongEn: 'Display is built for interactive human-facing surfaces, not headless high-volume batch loads.',
      },
    ],
    correctOptionIds: ['a'],
    explanationFr:
      'Savoir choisir le bon outil est central : API (Bulk/REST) pour les intégrations déterministes et forts volumes, CLI pour l’automatisation locale/DevOps et scripts développeurs, MCP pour connecter dynamiquement des agents/LLM aux outils Salesforce, et Skills pour enseigner la méthode.',
    explanationEn:
      'Choose the right mechanism: APIs for deterministic system-to-system and bulk workloads, CLI for developer/DevOps automation, MCP for AI agent tool calling, and Skills for reusable guidance.',
    examReflexFr: 'Vous voyez « batch fort volume / déterministe / zéro LLM » → API (pas MCP ni Skills).',
    resourceRefId: 'res-d1-toolkit',
    videoTimestamp: '06:28',
  },
  {
    id: 'aif-d1-11',
    domainId: 'dom-aiforce-headless',
    objective: 'Choosing MCP vs API vs CLI vs Skills (Developer Workflow)',
    type: 'single',
    selectCount: 1,
    difficulty: 'intermediate',
    promptEn:
      'A release engineer runs automated CI/CD pipeline commands to deploy metadata packages, execute Apex test suites, and seed scratch orgs from a terminal without conversational AI reasoning. Which tool in the ecosystem best fits this workflow?',
    promptFr:
      'Un release engineer exécute des commandes automatisées dans un pipeline CI/CD pour déployer des paquets de métadonnées, lancer des tests Apex et alimenter des scratch orgs depuis un terminal, sans raisonnement IA conversationnel. Quel outil de l’écosystème correspond le mieux à ce flux ?',
    options: [
      {
        id: 'a',
        textEn: 'Salesforce CLI, built for scriptable terminal automation and CI/CD DevOps tasks.',
        textFr: 'Salesforce CLI, conçu pour l’automatisation scriptable en terminal et les tâches DevOps CI/CD.',
      },
      {
        id: 'b',
        textEn: 'Headless Experience Layer (HXL), which deploys Apex test suites through card templates.',
        textFr: 'Headless Experience Layer (HXL), qui déploie des suites de tests Apex via des modèles de cartes.',
        whyWrongFr: 'HXL est une couche de présentation UI, pas un outil de déploiement CI/CD.',
        whyWrongEn: 'HXL is a UI rendering layer, not a CI/CD deployment tool.',
      },
      {
        id: 'c',
        textEn: 'Slack Recap, which executes package deployments at the end of a sprint.',
        textFr: 'Slack Recap, qui exécute des déploiements de paquets en fin de sprint.',
        whyWrongFr: 'Slack Recap synthétise l’activité des canaux pour rattraper le retard ; il n’exécute pas de pipelines CI/CD.',
        whyWrongEn: 'Slack Recap summarizes channel activity; it does not run CI/CD deployments.',
      },
    ],
    correctOptionIds: ['a'],
    explanationFr:
      'Salesforce CLI reste le choix naturel pour les pipelines CI/CD, le scripting terminal, la gestion de scratch orgs et le déploiement de métadonnées.',
    explanationEn:
      'Salesforce CLI is purpose-built for repeatable terminal scripting, CI/CD pipelines, scratch org lifecycle, and metadata deployments.',
    examReflexFr: 'Vous voyez « CI/CD / terminal / scratch org / déploiement métadonnées » → CLI.',
    resourceRefId: 'res-d1-toolkit',
    videoTimestamp: '06:42',
  },
  {
    id: 'aif-d1-12',
    domainId: 'dom-aiforce-headless',
    objective: 'Data Foundation & Headless AIforce',
    type: 'single',
    selectCount: 1,
    difficulty: 'foundational',
    promptEn:
      'A retailer notices that its headless AI agents deliver inconsistent answers because customer loyalty status lives in an external warehouse, orders reside in ERP, and support tickets sit in Service Cloud—with no unified identity resolution. Which layer provides the harmonized customer context required before agents act?',
    promptFr:
      'Un distributeur constate que ses agents IA headless donnent des réponses incohérentes car le statut de fidélité client se trouve dans un entrepôt externe, les commandes dans l’ERP et les tickets dans Service Cloud, sans résolution d’identité unifiée. Quelle couche fournit le contexte client harmonisé nécessaire avant que les agents n’agissent ?',
    options: [
      {
        id: 'a',
        textEn: 'A strong Data Foundation (e.g., Data 360 / unified data model) that harmonizes records and identity across sources.',
        textFr: 'Une Data Foundation solide (ex. Data 360 / modèle de données unifié) qui harmonise les enregistrements et l’identité entre les sources.',
      },
      {
        id: 'b',
        textEn: 'Increasing the timeout threshold of the Slack client.',
        textFr: 'L’augmentation du délai d’expiration (timeout) du client Slack.',
        whyWrongFr: 'Un timeout plus long n’unifie pas des données fragmentées et ne résout pas les identités clients.',
        whyWrongEn: 'Longer timeouts do not unify fragmented customer data or resolve identities.',
      },
      {
        id: 'c',
        textEn: 'Adding more options to the agent’s HXL display template.',
        textFr: 'L’ajout de plus d’options au modèle d’affichage HXL de l’agent.',
        whyWrongFr: 'HXL améliore le rendu visuel mais ne corrige pas la fragmentation ni la qualité des données sous-jacentes.',
        whyWrongEn: 'HXL improves visual rendering, not underlying data fragmentation.',
      },
    ],
    correctOptionIds: ['a'],
    explanationFr:
      'Des agents headless fiables exigent une Data Foundation solide : unification des données, résolution d’identité et contexte partagé (ex. Data 360) pour éviter les réponses contradictoires entre silos.',
    explanationEn:
      'Reliable headless agents depend on a unified Data Foundation (such as Data 360) that resolves customer identities and harmonizes fragmented sources before reasoning or acting.',
    examReflexFr: 'Vous voyez « données dispersées / pas de résolution d’identité / réponses incohérentes » → Data Foundation.',
    resourceRefId: 'res-d1-data',
    videoTimestamp: '01:52',
  },
  {
    id: 'aif-d1-13',
    domainId: 'dom-aiforce-headless',
    objective: 'AIforce Impact & HPI Billing',
    type: 'single',
    selectCount: 1,
    difficulty: 'tricky',
    promptEn:
      'A Salesforce admin is asked by Finance to evaluate how activating Headless / AIforce capabilities (such as external agent invocations via the Headless Toolkit) impacts platform consumption and billing. What should the admin communicate based on official Salesforce guidance?',
    promptFr:
      'La direction financière demande à un administrateur Salesforce d’évaluer l’impact de l’activation des capacités Headless / AIforce (comme les invocations par des agents externes via le Headless Toolkit) sur la consommation et la facturation. Que doit communiquer l’administrateur selon la documentation officielle Salesforce ?',
    options: [
      {
        id: 'a',
        textEn: 'Headless Platform Interactions (HPI) and usage-based consumption must be reviewed in the org’s billing and entitlement model before broad rollout.',
        textFr: 'Les interactions HPI (Headless Platform Interactions) et la consommation à l’usage doivent être vérifiées dans le modèle de facturation et de droits de l’org avant un déploiement massif.',
      },
      {
        id: 'b',
        textEn: 'All external MCP calls bypass Salesforce usage accounting completely and are always unlimited regardless of contract.',
        textFr: 'Tous les appels MCP externes contournent totalement la comptabilisation Salesforce et sont toujours illimités quel que soit le contrat.',
        whyWrongFr: 'Les interactions headless sont suivies et peuvent impliquer une facturation/consommation spécifique (HPI) selon les droits contractuels.',
        whyWrongEn: 'Headless interactions are tracked and governed by entitlement/usage models (such as HPI), not universally unlimited.',
      },
      {
        id: 'c',
        textEn: 'Billing is calculated exclusively by the number of Slack emojis used on HXL cards.',
        textFr: 'La facturation est calculée exclusivement selon le nombre d’emojis Slack utilisés sur les cartes HXL.',
        whyWrongFr: 'Les réactions Slack ne constituent pas l’unité de facturation AIforce/Headless.',
        whyWrongEn: 'Emoji reactions are unrelated to AIforce/HPI billing.',
      },
    ],
    correctOptionIds: ['a'],
    explanationFr:
      'Avant de déployer AIforce/Headless à grande échelle, l’administrateur doit consulter les articles officiels sur l’impact AIforce et les Headless Platform Interactions (HPI) afin d’anticiper la consommation, les limites et les coûts liés au contrat.',
    explanationEn:
      'Admins must review Salesforce’s official AIforce and Headless Platform Interactions (HPI) billing guidance to align agentic traffic and usage entitlements before wide rollout.',
    examReflexFr: 'Vous voyez « impact facturation / consommation des appels headless externes » → Vérifier HPI et les droits contractuels.',
    resourceRefId: 'res-d1-hpi',
    videoTimestamp: '06:55',
  },
  {
    id: 'aif-d1-14',
    domainId: 'dom-aiforce-headless',
    objective: 'HXL Docs & Use Cases in Action',
    type: 'single',
    selectCount: 1,
    difficulty: 'intermediate',
    promptEn:
      'A product team wants to embed live Salesforce headless capabilities into a customer-facing workflow where users interact via an AI assistant outside Lightning Experience, while keeping CRM governance, auditability, and structured UI components intact. Which combination best summarizes the Headless 360 / AIforce architecture?',
    promptFr:
      'Une équipe produit veut intégrer des capacités headless Salesforce en temps réel dans un parcours client où les utilisateurs interagissent via un assistant IA hors de Lightning Experience, tout en préservant la gouvernance CRM, la traçabilité et les composants UI structurés. Quelle combinaison résume le mieux l’architecture Headless 360 / AIforce ?',
    options: [
      {
        id: 'a',
        textEn: 'Hosted MCP Server for governed tool access, Agentic Identity for user-scoped trust, and HXL to render structured interactive experiences across channels.',
        textFr: 'Serveur MCP hébergé pour l’accès gouverné aux outils, Agentic Identity pour la confiance liée à l’utilisateur, et HXL pour afficher des expériences interactives structurées sur les canaux.',
      },
      {
        id: 'b',
        textEn: 'Static CSV exports emailed daily to the assistant with no authentication layer.',
        textFr: 'Des exports CSV statiques envoyés chaque jour par e-mail à l’assistant sans couche d’authentification.',
        whyWrongFr: 'Des fichiers CSV statiques ne fournissent ni gouvernance temps réel, ni auditabilité, ni UI interactive.',
        whyWrongEn: 'Static CSVs provide no real-time governance, auditability, or interactive UI.',
      },
      {
        id: 'c',
        textEn: 'Duplicating all Salesforce records into an unmanaged local browser database.',
        textFr: 'La duplication de tous les enregistrements Salesforce dans une base locale de navigateur non gérée.',
        whyWrongFr: 'Dupliquer les données côté client viole la sécurité, la fraîcheur des données et la gouvernance CRM.',
        whyWrongEn: 'Client-side duplication violates security, freshness, and CRM governance.',
      },
    ],
    correctOptionIds: ['a'],
    explanationFr:
      'Headless 360 / AIforce permet de consommer Salesforce hors de Lightning tout en conservant ses piliers de confiance : MCP (outils gouvernés), Agentic Identity (sécurité/traçabilité par utilisateur) et HXL (UI structurée).',
    explanationEn:
      'AIforce/Headless 360 brings CRM beyond Lightning while preserving trust through MCP (governed tools), Agentic Identity (user-scoped security & audit), and HXL (consistent UI).',
    examReflexFr: 'Vous voyez « hors de Lightning mais gouverné, auditable et interactif » → MCP + Agentic Identity + HXL.',
    resourceRefId: 'res-d1-usecases',
    videoTimestamp: '07:10',
  },
  // Pilot (unscored) questions for Domain 1
  {
    id: 'aif-d1-p1',
    domainId: 'dom-aiforce-headless',
    objective: 'Pilot — HXL Component Reuse',
    type: 'single',
    selectCount: 1,
    difficulty: 'intermediate',
    promptEn:
      '[Pilot] An engineering team maintains separate rendering templates for Slack and an external web chat for the same Case Escalation action. Which maintenance issue does adopting HXL directly eliminate?',
    promptFr:
      '[Pilote] Une équipe d’ingénierie maintient des modèles d’affichage séparés pour Slack et un chat web externe pour la même action d’escalade de Case. Quel problème de maintenance l’adoption de HXL élimine-t-elle directement ?',
    options: [
      {
        id: 'a',
        textEn: 'UI drift and duplicated front-end definitions across each consuming channel.',
        textFr: 'La dérive d’interface et la duplication des définitions front-end sur chaque canal consommateur.',
      },
      {
        id: 'b',
        textEn: 'The need for Salesforce user authentication on external surfaces.',
        textFr: 'Le besoin d’authentification des utilisateurs Salesforce sur les surfaces externes.',
        whyWrongFr: 'HXL ne supprime jamais les exigences d’authentification ou d’Agentic Identity.',
        whyWrongEn: 'HXL never removes authentication or Agentic Identity requirements.',
      },
      {
        id: 'c',
        textEn: 'The requirement to define business validation rules on the Case object.',
        textFr: 'L’obligation de définir des règles de validation métier sur l’objet Case.',
        whyWrongFr: 'Les règles de validation métier restent gérées côté plateforme Salesforce.',
        whyWrongEn: 'Business validation rules remain on the Salesforce platform.',
      },
    ],
    correctOptionIds: ['a'],
    explanationFr:
      'HXL évite de dupliquer la logique de présentation pour chaque canal cible, réduisant la dérive visuelle et le coût de maintenance.',
    explanationEn:
      'HXL removes duplicated channel-specific UI definitions and prevents presentation drift across hosts.',
    examReflexFr: 'Vous voyez « UI dupliquées sur plusieurs canaux » → HXL.',
    resourceRefId: 'res-d1-hxl-docs',
    videoTimestamp: '04:50',
    isUnscoredPilot: true,
  },
  {
    id: 'aif-d1-p2',
    domainId: 'dom-aiforce-headless',
    objective: 'Pilot — MCP Security Boundary',
    type: 'single',
    selectCount: 1,
    difficulty: 'tricky',
    promptEn:
      '[Pilot] An AI client calls the Display tool after invoking Discover and Describe on a custom object. What guarantees that sensitive fields hidden by Field-Level Security (FLS) do not appear in the rendered output?',
    promptFr:
      '[Pilote] Un client IA appelle l’outil Display après avoir invoqué Discover et Describe sur un objet personnalisé. Qu’est-ce qui garantit que les champs sensibles masqués par la Field-Level Security (FLS) n’apparaissent pas dans le rendu ?',
    options: [
      {
        id: 'a',
        textEn: 'Salesforce platform enforcement respects the user’s Access Ceiling, including CRUD and FLS, on every headless tool call.',
        textFr: 'L’application des règles par la plateforme Salesforce respecte l’Access Ceiling de l’utilisateur (dont CRUD et FLS) à chaque appel d’outil headless.',
      },
      {
        id: 'b',
        textEn: 'A polite reminder appended to the user’s natural-language question.',
        textFr: 'Un rappel poli ajouté à la question en langage naturel de l’utilisateur.',
        whyWrongFr: 'Les instructions en langage naturel ne garantissent jamais le masquage des champs FLS.',
        whyWrongEn: 'Natural-language prompts never enforce FLS.',
      },
      {
        id: 'c',
        textEn: 'The browser’s dark-mode stylesheet hides restricted labels automatically.',
        textFr: 'La feuille de style mode sombre du navigateur masque automatiquement les libellés restreints.',
        whyWrongFr: 'Le CSS n’a aucun lien avec le contrôle d’accès serveur Salesforce.',
        whyWrongEn: 'CSS styling provides zero server-side access control.',
      },
    ],
    correctOptionIds: ['a'],
    explanationFr:
      'Toutes les interactions MCP/Headless passent par la gouvernance Salesforce qui applique CRUD, FLS et sharing rules selon l’identité effective de l’utilisateur.',
    explanationEn:
      'Salesforce enforces the user’s Access Ceiling—including CRUD, FLS, and sharing—server-side on every headless call.',
    examReflexFr: 'Vous voyez « garantir FLS/CRUD sur un outil headless » → Application serveur via Access Ceiling.',
    resourceRefId: 'res-d1-intro',
    videoTimestamp: '03:55',
    isUnscoredPilot: true,
  },
];
