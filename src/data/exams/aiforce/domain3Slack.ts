import type { ExamQuestion } from '../../../types/exam';

export const domain3SlackQuestions: ExamQuestion[] = [
  {
    id: 'aif-d3-01',
    domainId: 'dom-slack',
    objective: 'Outbound Slackbot Connections vs Inbound Slack MCP Server',
    type: 'single',
    selectCount: 1,
    difficulty: 'intermediate',
    promptEn:
      'A company wants two separate flows: (1) employees inside Slack ask Slackbot to look up CRM details in Salesforce and tickets in Jira; (2) an external IDE AI assistant reads relevant engineering context stored inside authorized Slack channels. Which direction correctly maps these two MCP flows?',
    promptFr:
      'Une entreprise souhaite deux flux distincts : (1) des employés dans Slack demandent à Slackbot de consulter des infos CRM dans Salesforce et des tickets Jira ; (2) un assistant IA d’IDE externe lit du contexte technique stocké dans des canaux Slack autorisés. Quelle orientation correspond correctement à ces deux flux MCP ?',
    options: [
      {
        id: 'a',
        textEn: 'Flow 1 is outbound (Slackbot → Salesforce/third-party apps via MCP); Flow 2 is inbound (external AI client → Slack MCP Server).',
        textFr: 'Le flux 1 est sortant (Slackbot → Salesforce/apps tierces via MCP) ; le flux 2 est entrant (client IA externe → Slack MCP Server).',
      },
      {
        id: 'b',
        textEn: 'Flow 1 uses the Slack MCP Server exclusively; Flow 2 uses Slackbot outbound connectors.',
        textFr: 'Le flux 1 utilise exclusivement le Slack MCP Server ; le flux 2 utilise les connecteurs sortants de Slackbot.',
        whyWrongFr: 'Les deux directions sont inversées : Slackbot initie les appels sortants vers des apps tierces, tandis que le Slack MCP Server expose Slack aux clients entrants.',
        whyWrongEn: 'The directions are reversed: Slackbot reaches out to external tools, while the Slack MCP Server serves inbound external AI clients.',
      },
      {
        id: 'c',
        textEn: 'Both flows require exporting Slack channels into CSV files daily.',
        textFr: 'Les deux flux imposent d’exporter quotidiennement les canaux Slack au format CSV.',
        whyWrongFr: 'MCP remplace précisément les exports manuels par des connexions gouvernées en temps réel.',
        whyWrongEn: 'MCP provides live, governed connections—not daily CSV exports.',
      },
    ],
    correctOptionIds: ['a'],
    explanationFr:
      'Retenez le sens du flux MCP dans Slack : sortant = Slackbot appelle d’autres systèmes (Salesforce, apps tierces) ; entrant = un assistant IA externe appelle le Slack MCP Server pour accéder au contexte Slack autorisé.',
    explanationEn:
      'Think directionally: outbound = Slackbot connecting to external apps via MCP; inbound = external AI clients calling the Slack MCP Server.',
    examReflexFr: 'Vous voyez « Slackbot interroge Salesforce/Jira » → Sortant ; « outil IA externe lit Slack » → Slack MCP Server (Entrant).',
    resourceRefId: 'res-d3-mcp-guide',
    videoTimestamp: '08:15',
  },
  {
    id: 'aif-d3-02',
    domainId: 'dom-slack',
    objective: 'Individual Account Requirement for Third-Party MCP Servers',
    type: 'single',
    selectCount: 1,
    difficulty: 'tricky',
    promptEn:
      'An admin approves a third-party project management MCP server so Slackbot can pull task updates. However, a new hire without an account in that third-party app asks Slackbot to read a private project board. What happens?',
    promptFr:
      'Un administrateur approuve un serveur MCP tiers de gestion de projet afin que Slackbot puisse récupérer l’avancement des tâches. Cependant, un nouvel arrivant qui n’a pas encore de compte dans cette application tierce demande à Slackbot de lire un tableau de projet privé. Que se passe-t-il ?',
    options: [
      {
        id: 'a',
        textEn: 'Access is denied because users need their own individual authenticated account in the third-party app; the admin’s approval does not grant shared credentials.',
        textFr: 'L’accès est refusé car chaque utilisateur doit disposer de son propre compte individuel authentifié dans l’application tierce ; l’approbation de l’admin ne partage pas d’identifiants.',
      },
      {
        id: 'b',
        textEn: 'Slackbot automatically borrows the workspace admin’s token to display the board.',
        textFr: 'Slackbot emprunte automatiquement le jeton (token) de l’administrateur du workspace pour afficher le tableau.',
        whyWrongFr: 'Slackbot n’utilise jamais le compte de l’administrateur pour contourner l’authentification individuelle.',
        whyWrongEn: 'Slackbot never borrows admin credentials to bypass individual access.',
      },
      {
        id: 'c',
        textEn: 'Slack creates a temporary guest license in the third-party app automatically.',
        textFr: 'Slack crée automatiquement une licence invité temporaire dans l’application tierce.',
        whyWrongFr: 'Slack ne provisionne pas automatiquement de licences payantes dans des applications tierces.',
        whyWrongEn: 'Slack does not auto-provision paid accounts in external apps.',
      },
    ],
    correctOptionIds: ['a'],
    explanationFr:
      'L’approbation d’un serveur MCP tiers par l’administrateur autorise la connexion au niveau du workspace, mais chaque utilisateur doit toujours s’authentifier avec son propre compte individuel dans l’outil tiers et reste limité à ses droits réels.',
    explanationEn:
      'Admin approval enables the integration, but each user must hold and authenticate their own individual account in the third-party system.',
    examReflexFr: 'Vous voyez « serveur MCP tiers approuvé mais utilisateur sans compte dans l’outil » → Refus (compte individuel requis).',
    resourceRefId: 'res-d3-mcp-connect',
    videoTimestamp: '08:52',
  },
  {
    id: 'aif-d3-03',
    domainId: 'dom-slack',
    objective: 'Privacy of DMs and Private Channels (Even for Admins)',
    type: 'single',
    selectCount: 1,
    difficulty: 'tricky',
    promptEn:
      'A Slack Workspace Admin uses Slack AI Search to investigate a customer escalation and asks for a summary of discussions held inside a private channel and direct messages to which the admin has NOT been invited. What will Slack AI return?',
    promptFr:
      'Un administrateur de workspace Slack utilise Slack AI Search pour enquêter sur une escalade client et demande un résumé de discussions tenues dans un canal privé et des messages directs (DM) auxquels il n’a PAS été invité. Que va renvoyer Slack AI ?',
    options: [
      {
        id: 'a',
        textEn: 'Only messages from public channels and private spaces the admin already has access to; Slack AI respects privacy boundaries even for admins.',
        textFr: 'Uniquement les messages des canaux publics et des espaces privés auxquels l’admin a déjà accès ; Slack AI respecte les frontières de confidentialité même pour les admins.',
      },
      {
        id: 'b',
        textEn: 'Every DM and private channel matching the keyword, because Workspace Admins override Slack AI visibility rules.',
        textFr: 'Tous les DM et canaux privés contenant le mot-clé, car les admins de workspace outrepassent les règles de visibilité de Slack AI.',
        whyWrongFr: 'Slack AI respecte strictement les ACL existantes : un admin ne voit pas dans Slack AI un DM ou canal privé dont il n’est pas membre.',
        whyWrongEn: 'Slack AI strictly respects existing membership/ACL boundaries—even for Workspace Admins.',
      },
      {
        id: 'c',
        textEn: 'An anonymized transcript of all private DMs sent across the organization.',
        textFr: 'Une transcription anonymisée de tous les DM privés envoyés dans l’organisation.',
        whyWrongFr: 'Slack AI ne génère aucune transcription cachée de DM non autorisés.',
        whyWrongEn: 'Slack AI never exposes transcripts of private conversations a user cannot access.',
      },
    ],
    correctOptionIds: ['a'],
    explanationFr:
      'Principe fondamental de confiance Slack AI : l’IA ne révèle jamais ce que l’utilisateur ne peut pas déjà lire lui-même. Les DM et canaux privés restent strictement confidentiels, y compris face aux requêtes Slack AI d’un administrateur.',
    explanationEn:
      'Slack AI enforces existing visibility rules: it only summarizes and cites channels, DMs, and threads the requesting user is already allowed to access—admins included.',
    examReflexFr: 'Vous voyez « admin demande via Slack AI un DM/canal privé dont il n’est pas membre » → Jamais exposé.',
    resourceRefId: 'res-d3-slack-ai',
    videoTimestamp: '09:30',
  },
  {
    id: 'aif-d3-04',
    domainId: 'dom-slack',
    objective: 'No LLM Training on Customer Data',
    type: 'single',
    selectCount: 1,
    difficulty: 'foundational',
    promptEn:
      'A Legal Director worries that enabling Slack AI features will expose confidential contract negotiations to train external foundation models shared with competing companies. What accurately describes Slack AI’s data handling guarantee?',
    promptFr:
      'Une directrice juridique craint que l’activation de Slack AI n’expose des négociations contractuelles confidentielles pour entraîner des modèles de fondation externes partagés avec des concurrents. Quelle affirmation décrit exactement la garantie de gestion des données de Slack AI ?',
    options: [
      {
        id: 'a',
        textEn: 'Customer data stays inside Slack’s trust boundary and is NOT used to train third-party or shared foundation LLMs.',
        textFr: 'Les données clients restent dans la frontière de confiance de Slack et ne sont PAS utilisées pour entraîner des LLM de fondation tiers ou partagés.',
      },
      {
        id: 'b',
        textEn: 'Public channel messages are used to train shared models, while DMs are excluded.',
        textFr: 'Les messages de canaux publics servent à entraîner les modèles partagés, seuls les DM sont exclus.',
        whyWrongFr: 'Aucune donnée client Slack AI (publique ou privée) n’est utilisée pour entraîner des LLM externes.',
        whyWrongEn: 'Neither public nor private customer data is used to train shared LLMs.',
      },
      {
        id: 'c',
        textEn: 'Data is retained by third-party model vendors for 36 months for continuous retraining.',
        textFr: 'Les données sont conservées par les fournisseurs de modèles tiers pendant 36 mois pour réentraînement continu.',
        whyWrongFr: 'C’est l’opposé des engagements de confidentialité et de non-entraînement de Slack AI.',
        whyWrongEn: 'This contradicts Slack AI’s privacy and zero-training commitment.',
      },
    ],
    correctOptionIds: ['a'],
    explanationFr:
      'Slack AI garantit que les données des clients ne sont jamais utilisées pour entraîner les LLM (qu’ils soient internes à d’autres clients ou fournis par des tiers).',
    explanationEn:
      'Slack AI keeps customer content within its trust boundary and never uses customer data to train third-party or cross-customer LLMs.',
    examReflexFr: 'Vous voyez « entraînement des LLM avec les messages Slack » → Non-entraînement garanti.',
    resourceRefId: 'res-d3-slack-ai',
    videoTimestamp: '10:02',
  },
  {
    id: 'aif-d3-05',
    domainId: 'dom-slack',
    objective: '3 Governance Layers: Approval / Server Access / Tool Access',
    type: 'single',
    selectCount: 1,
    difficulty: 'tricky',
    promptEn:
      'An admin wants to allow the Finance team to connect Slackbot to an external ERP MCP server, allow them to read invoice statuses, and strictly block the tool that submits wire transfers. Which three governance layers in Slack MCP administration work together to enforce this?',
    promptFr:
      'Un admin veut permettre à l’équipe Finance de connecter Slackbot à un serveur MCP ERP externe, l’autoriser à lire le statut des factures et bloquer strictement l’outil qui soumet des virements bancaires. Quelles trois couches de gouvernance de l’administration MCP Slack s’articulent pour imposer cela ?',
    options: [
      {
        id: 'a',
        textEn: 'Workspace Approval, Server Access (who can connect), and Tool Access (which individual actions/tools are allowed).',
        textFr: 'Approval (approbation au niveau du workspace), Server Access (qui peut se connecter au serveur) et Tool Access (quels outils/actions précis sont autorisés).',
      },
      {
        id: 'b',
        textEn: 'Theme Color, Emoji Permissions, and Custom Statuses.',
        textFr: 'Couleur du thème, permissions d’emojis et statuts personnalisés.',
        whyWrongFr: 'Ces paramètres d’expérience utilisateur ne gouvernent pas les serveurs MCP.',
        whyWrongEn: 'UI preferences do not govern MCP servers or tools.',
      },
      {
        id: 'c',
        textEn: 'Billing Tier, Channel Naming, and Message Retention.',
        textFr: 'Niveau de facturation, nommage des canaux et rétention des messages.',
        whyWrongFr: 'Ces éléments ne constituent pas les trois contrôles d’accès granulaires MCP.',
        whyWrongEn: 'These are not the three granular MCP access-control layers.',
      },
    ],
    correctOptionIds: ['a'],
    explanationFr:
      'La gouvernance MCP dans Slack repose sur 3 couches progressives : (1) Approval (approuver ou bloquer le serveur au niveau org/workspace), (2) Server access (définir quels utilisateurs/groupes y accèdent), et (3) Tool access (autoriser ou bloquer des outils précis comme la lecture vs le virement).',
    explanationEn:
      'Slack MCP governance operates across three layers: Approval (allow/deny the server), Server access (control which users can connect), and Tool access (granularity over individual tools).',
    examReflexFr: 'Vous voyez « approuver un serveur + choisir qui y accède + bloquer une action précise » → Approval / Server access / Tool access.',
    resourceRefId: 'res-d3-mcp-guide',
    videoTimestamp: '10:35',
  },
  {
    id: 'aif-d3-06',
    domainId: 'dom-slack',
    objective: 'Slack AI Features: Summarize vs AI Search vs Recap',
    type: 'single',
    selectCount: 1,
    difficulty: 'foundational',
    promptEn:
      'An account manager returns from a week of vacation and wants a concise daily digest covering all key updates across the 12 project channels they follow, without opening each channel individually. Which Slack AI feature fits best?',
    promptFr:
      'Un account manager rentre d’une semaine de congés et souhaite un condensé quotidien couvrant toutes les mises à jour clés des 12 canaux projet qu’il suit, sans ouvrir chaque canal individuellement. Quelle fonctionnalité Slack AI est la plus adaptée ?',
    options: [
      {
        id: 'a',
        textEn: 'Recap, which generates a personalized daily digest across selected channels you need to catch up on.',
        textFr: 'Recap, qui génère un résumé quotidien personnalisé à travers une sélection de canaux à rattraper.',
      },
      {
        id: 'b',
        textEn: 'Huddle Notes, which transcribes live voice and video meetings into a Canvas.',
        textFr: 'Huddle Notes, qui transcrit les réunions audio/vidéo en direct dans un Canvas.',
        whyWrongFr: 'Huddle Notes concerne un appel audio/vidéo en direct, pas un digest multi-canaux après des congés.',
        whyWrongEn: 'Huddle Notes captures live huddles into a Canvas, not multi-channel vacation digests.',
      },
      {
        id: 'c',
        textEn: 'AI Workflow Builder, which triggers automated form approvals.',
        textFr: 'AI Workflow Builder, qui déclenche des approbations de formulaires automatisées.',
        whyWrongFr: 'AI Workflow Builder sert à créer des automatisations de processus, pas des résumés de rattrapage.',
        whyWrongEn: 'AI Workflow Builder creates automated workflows rather than catch-up digests.',
      },
    ],
    correctOptionIds: ['a'],
    explanationFr:
      'Distinguez bien : Recap = digest quotidien multi-canaux (« qu’ai-je manqué ? ») ; Summarize = résumé d’un fil/canal précis ouvert ; AI Search = poser une question en langage naturel avec sources citées ; Huddle Notes/Canvas = notes structurées d’un huddle.',
    explanationEn:
      'Recap delivers personalized daily digests across multiple channels. Summarize handles a specific channel/thread, AI Search answers questions with citations, and Huddle Notes documents live huddles in Canvas.',
    examReflexFr: 'Vous voyez « retour de congés / digest de plusieurs canaux » → Recap.',
    resourceRefId: 'res-d3-slack-ai',
    videoTimestamp: '11:08',
  },
  {
    id: 'aif-d3-07',
    domainId: 'dom-slack',
    objective: 'Slack AI Features: Huddle Notes / Canvas vs AI Search',
    type: 'single',
    selectCount: 1,
    difficulty: 'intermediate',
    promptEn:
      'Two solution engineers finish a 30-minute troubleshooting huddle in Slack and want structured key takeaways and action items captured automatically inside a collaborative document linked to the channel. Which Slack AI feature handles this?',
    promptFr:
      'Deux ingénieurs solutions terminent un huddle de dépannage de 30 minutes dans Slack et veulent que les points clés et actions structurées soient automatiquement enregistrés dans un document collaboratif lié au canal. Quelle fonctionnalité Slack AI gère cela ?',
    options: [
      {
        id: 'a',
        textEn: 'Huddle Notes captured automatically into a Slack Canvas.',
        textFr: 'Huddle Notes enregistré automatiquement dans un Slack Canvas.',
      },
      {
        id: 'b',
        textEn: 'Slack Code channel execution.',
        textFr: 'L’exécution dans un canal Slack Code.',
        whyWrongFr: 'Slack Code sert à collaborer sur du code/tâches de développement avec des agents IA.',
        whyWrongEn: 'Slack Code targets AI-assisted coding workflows, not meeting notes.',
      },
      {
        id: 'c',
        textEn: 'AI Search across historical public channels.',
        textFr: 'AI Search sur les canaux publics historiques.',
        whyWrongFr: 'AI Search répond à une question ponctuelle à partir de messages existants, il ne génère pas les notes d’un huddle en cours.',
        whyWrongEn: 'AI Search answers ad-hoc queries rather than auto-capturing live huddle minutes.',
      },
    ],
    correctOptionIds: ['a'],
    explanationFr:
      'Huddle Notes écoute un huddle (audio/partage d’écran) avec l’accord des participants et génère automatiquement des notes structurées et actions dans un Slack Canvas.',
    explanationEn:
      'Huddle Notes automatically turns live huddle discussions into organized takeaways and action items inside a Slack Canvas.',
    examReflexFr: 'Vous voyez « résumé automatique d’un appel/huddle + actions dans un doc » → Huddle Notes / Canvas.',
    resourceRefId: 'res-d3-slack-ai',
    videoTimestamp: '11:30',
  },
  {
    id: 'aif-d3-08',
    domainId: 'dom-slack',
    objective: 'Slackbot for Sales Planning & Agents',
    type: 'single',
    selectCount: 1,
    difficulty: 'intermediate',
    promptEn:
      'A sales director wants reps to stay inside Slack while asking a conversational assistant to inspect Salesforce account plans, pull recent channel discussions, and highlight stalled opportunities before a forecast call. Which capability supports this end-to-end flow?',
    promptFr:
      'Un directeur commercial souhaite que les commerciaux restent dans Slack tout en demandant à un assistant conversationnel d’inspecter les plans de compte Salesforce, d’extraire les discussions récentes du canal et de signaler les opportunités bloquées avant une réunion de forecast. Quelle capacité supporte ce flux de bout en bout ?',
    options: [
      {
        id: 'a',
        textEn: 'Slackbot connected to Salesforce (with Slack AI context) for sales planning directly in the flow of work.',
        textFr: 'Slackbot connecté à Salesforce (avec le contexte Slack AI) pour la planification commerciale directement dans le flux de travail.',
      },
      {
        id: 'b',
        textEn: 'Manually screenshotting Lightning dashboards and pinning PNGs in the channel every morning.',
        textFr: 'Faire des captures d’écran manuelles des tableaux de bord Lightning et les épingler chaque matin dans le canal.',
        whyWrongFr: 'Une approche manuelle n’est ni conversationnelle ni en temps réel.',
        whyWrongEn: 'Manual screenshots are neither conversational nor live.',
      },
      {
        id: 'c',
        textEn: 'Slack Recap alone, without any connection to Salesforce records.',
        textFr: 'Slack Recap seul, sans aucune connexion aux enregistrements Salesforce.',
        whyWrongFr: 'Recap ne résume que l’activité des canaux Slack, pas les opportunités CRM en direct.',
        whyWrongEn: 'Recap summarizes Slack channel activity only, not live CRM account plans.',
      },
    ],
    correctOptionIds: ['a'],
    explanationFr:
      'Slackbot pour la planification commerciale combine le contexte collaboratif de Slack et les données CRM Salesforce en direct afin de préparer les revues de compte et forecasts sans changer d’outil.',
    explanationEn:
      'Slackbot connected to Salesforce combines conversational CRM data with Slack channel context right inside the flow of work.',
    examReflexFr: 'Vous voyez « préparer un forecast / plan de compte Salesforce sans quitter Slack » → Slackbot.',
    resourceRefId: 'res-d3-sales-planning',
    videoTimestamp: '11:55',
  },
  {
    id: 'aif-d3-09',
    domainId: 'dom-slack',
    objective: 'Slack Code & 4-Step Code Channel Workflow',
    type: 'single',
    selectCount: 1,
    difficulty: 'intermediate',
    promptEn:
      'An engineering squad adopts Slack Code to fix bugs collaboratively inside a dedicated code channel. Which sequence best represents the 4-step Slack Code workflow?',
    promptFr:
      'Une équipe d’ingénierie adopte Slack Code pour corriger des bugs de façon collaborative dans un canal dédié. Quelle séquence représente le mieux le workflow Slack Code en 4 étapes ?',
    options: [
      {
        id: 'a',
        textEn: '1) Describe the task/issue in the code channel → 2) Agent gathers context & proposes a plan → 3) Agent implements/edits in the repo/branch → 4) Team reviews, validates, and merges.',
        textFr: '1) Décrire la tâche/bug dans le canal code → 2) L’agent collecte le contexte et propose un plan → 3) L’agent implémente dans le dépôt/branche → 4) L’équipe relit, valide et fusionne.',
      },
      {
        id: 'b',
        textEn: '1) Push directly to production → 2) Notify users → 3) Skip code review → 4) Archive the channel.',
        textFr: '1) Déployer directement en production → 2) Notifier les utilisateurs → 3) Ignorer la revue de code → 4) Archiver le canal.',
        whyWrongFr: 'Slack Code n’encourage jamais un déploiement direct en production sans contexte ni revue humaine.',
        whyWrongEn: 'Slack Code requires structured planning and human review before merging.',
      },
      {
        id: 'c',
        textEn: '1) Convert thread to PDF → 2) Email to QA → 3) Disable MCP → 4) Delete unit tests.',
        textFr: '1) Convertir le fil en PDF → 2) Envoyer par e-mail à la QA → 3) Désactiver MCP → 4) Supprimer les tests unitaires.',
        whyWrongFr: 'Ce flux ignore totalement l’assistance agentique collaborative de Slack Code.',
        whyWrongEn: 'That describes a manual offline process unrelated to Slack Code.',
      },
    ],
    correctOptionIds: ['a'],
    explanationFr:
      'Slack Code transforme un canal Slack en espace de développement collaboratif en 4 étapes : description du besoin, contexte & planification, exécution sur le code/branche, puis revue humaine et fusion.',
    explanationEn:
      'Slack Code follows a collaborative 4-step loop in a code channel: define the task, gather context/plan, execute changes, and human review/merge.',
    examReflexFr: 'Vous voyez « canal Slack Code / collaboration dev IA » → Décrire → Contexte/Plan → Exécuter → Revue/Merge.',
    resourceRefId: 'res-d3-slack-code',
    videoTimestamp: '12:25',
  },
  // Pilot (unscored) question for Domain 3
  {
    id: 'aif-d3-p1',
    domainId: 'dom-slack',
    objective: 'Pilot — AI Workflow Builder vs Agents',
    type: 'single',
    selectCount: 1,
    difficulty: 'intermediate',
    promptEn:
      '[Pilot] An HR team wants to automate a deterministic onboarding notification whenever a new hire submits a form in Slack, routing it to IT with fixed steps. Which Slack feature is most appropriate?',
    promptFr:
      '[Pilote] Une équipe RH veut automatiser une notification d’onboarding déterministe chaque fois qu’un nouvel arrivant soumet un formulaire dans Slack, en la routant vers l’IT selon des étapes fixes. Quelle fonctionnalité Slack est la plus adaptée ?',
    options: [
      {
        id: 'a',
        textEn: 'AI Workflow Builder, for creating structured, step-by-step automated workflows from natural language prompts.',
        textFr: 'AI Workflow Builder, pour créer des workflows automatisés structurés étape par étape à partir d’instructions en langage naturel.',
      },
      {
        id: 'b',
        textEn: 'Huddle Notes, which only records voice conversations.',
        textFr: 'Huddle Notes, qui n’enregistre que les conversations vocales.',
        whyWrongFr: 'Huddle Notes résume des appels audio/vidéo et ne gère pas des formulaires de routage RH.',
        whyWrongEn: 'Huddle Notes documents voice huddles rather than running form routing workflows.',
      },
      {
        id: 'c',
        textEn: 'Slack Code, reserved for editing software source code repositories.',
        textFr: 'Slack Code, réservé à l’édition de dépôts de code source.',
        whyWrongFr: 'Slack Code vise les tâches d’ingénierie logicielle, pas les formulaires d’onboarding RH.',
        whyWrongEn: 'Slack Code is for developer code tasks, not HR onboarding forms.',
      },
    ],
    correctOptionIds: ['a'],
    explanationFr:
      'Pour des automatisations déterministes déclenchées par un formulaire ou événement Slack, AI Workflow Builder permet de générer rapidement le workflow à partir d’une description.',
    explanationEn:
      'AI Workflow Builder accelerates deterministic, form-triggered automations inside Slack.',
    examReflexFr: 'Vous voyez « automatisation déterministe par formulaire dans Slack » → AI Workflow Builder.',
    resourceRefId: 'res-d3-slackbot',
    videoTimestamp: '11:45',
    isUnscoredPilot: true,
  },
];
