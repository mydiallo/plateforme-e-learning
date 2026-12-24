import type { ExamQuestion } from '../../../types/exam';

export const domain2SkillsQuestions: ExamQuestion[] = [
  {
    id: 'aif-d2-01',
    domainId: 'dom-ai-skills',
    objective: 'Method Problem vs Access Problem',
    type: 'single',
    selectCount: 1,
    difficulty: 'foundational',
    promptEn:
      'An AI agent already has full MCP connectivity and the required Salesforce permissions to read Opportunities and create Tasks. However, every rep gets inconsistent follow-up summaries because the agent skips discount approval checks and uses different formats. What type of problem is this, and what should the team create?',
    promptFr:
      'Un agent IA dispose déjà d’une connectivité MCP complète et des permissions Salesforce requises pour lire les Opportunités et créer des Tâches. Cependant, chaque commercial obtient des résumés de suivi incohérents car l’agent oublie la vérification d’approbation de remise et varie de format. De quel type de problème s’agit-il et que faut-il créer ?',
    options: [
      {
        id: 'a',
        textEn: 'A method problem—solve it with an AI Skill that encodes repeatable steps, checks, and output format.',
        textFr: 'Un problème de méthode — le résoudre avec un AI Skill qui encode les étapes reproductibles, les vérifications et le format de sortie.',
      },
      {
        id: 'b',
        textEn: 'An access problem—solve it by granting System Administrator rights to the MCP server.',
        textFr: 'Un problème d’accès — le résoudre en accordant les droits System Administrator au serveur MCP.',
        whyWrongFr: 'L’agent a déjà accès aux données ; élever les droits ne standardisera pas la procédure métier.',
        whyWrongEn: 'The agent already has data access; broadening privileges does not teach repeatable business methods.',
      },
      {
        id: 'c',
        textEn: 'A rendering problem—solve it by switching from Slack to email notifications.',
        textFr: 'Un problème de rendu — le résoudre en passant de Slack aux notifications par e-mail.',
        whyWrongFr: 'Changer de canal ne corrige pas l’oubli des vérifications métier ni le manque de structure.',
        whyWrongEn: 'Changing delivery channels does not enforce missing workflow checks.',
      },
    ],
    correctOptionIds: ['a'],
    explanationFr:
      'Les AI Skills résolvent les problèmes de méthode (« comment faire ») plutôt que les problèmes d’accès (« ai-je le droit »). Lorsque l’agent accède déjà aux bonnes données mais manque de rigueur ou de cohérence, un Skill standardise la démarche.',
    explanationEn:
      'AI Skills solve method problems (how to perform a task consistently), whereas MCP scopes and Salesforce permissions solve access problems.',
    examReflexFr: 'Vous voyez « l’agent a déjà accès mais saute des étapes / format incohérent » → Problème de méthode → AI Skill.',
    resourceRefId: 'res-d2-build-agent',
    videoTimestamp: '17:25',
  },
  {
    id: 'aif-d2-02',
    domainId: 'dom-ai-skills',
    objective: 'Skill File Structure (Name, Description, Instructions)',
    type: 'single',
    selectCount: 1,
    difficulty: 'foundational',
    promptEn:
      'An operations specialist is authoring their first reusable AI Skill file for quarterly pipeline hygiene. Which three core elements define a standard AI Skill file?',
    promptFr:
      'Un spécialiste opérations rédige son premier fichier AI Skill réutilisable pour l’hygiène trimestrielle du pipeline. Quels trois éléments fondamentaux définissent un fichier AI Skill standard ?',
    options: [
      {
        id: 'a',
        textEn: 'Name, Description, and Instructions.',
        textFr: 'Name (Nom), Description et Instructions.',
      },
      {
        id: 'b',
        textEn: 'Password, Endpoint URL, and CSS Theme.',
        textFr: 'Password (Mot de passe), Endpoint URL et CSS Theme.',
        whyWrongFr: 'Les Skills ne stockent jamais de mots de passe ni de thèmes CSS ; l’authentification est gérée par Agentic Identity.',
        whyWrongEn: 'Skills never embed passwords or CSS themes.',
      },
      {
        id: 'c',
        textEn: 'License Key, SOQL Index, and Trigger Context.',
        textFr: 'License Key, SOQL Index et Trigger Context.',
        whyWrongFr: 'Un Skill est un fichier de guidage lisible par l’agent (Name, Description, Instructions), pas un trigger Apex.',
        whyWrongEn: 'Skills are agent guidance artifacts (Name, Description, Instructions), not Apex triggers.',
      },
    ],
    correctOptionIds: ['a'],
    explanationFr:
      'La structure essentielle d’un AI Skill tient en 3 champs : Name (identifiant clair), Description (aide le modèle à savoir quand déclencher le Skill) et Instructions (procédure détaillée, règles métier, format de réponse).',
    explanationEn:
      'An AI Skill centers on three core components: Name (unique identifier), Description (used for skill discovery/selection), and Instructions (detailed execution guidance).',
    examReflexFr: 'Vous voyez « structure d’un fichier AI Skill » → Name / Description / Instructions.',
    resourceRefId: 'res-d2-build-agent',
    videoTimestamp: '17:50',
  },
  {
    id: 'aif-d2-03',
    domainId: 'dom-ai-skills',
    objective: 'Description Quality for Automatic Selection',
    type: 'single',
    selectCount: 1,
    difficulty: 'tricky',
    promptEn:
      'A team stores 15 AI Skills in their shared catalog, including one named "Account Review" with the vague description "Helps with accounts." Users complain that the agent rarely selects it automatically when asked to prepare an executive QBR briefing. What is the most effective fix?',
    promptFr:
      'Une équipe stocke 15 AI Skills dans son catalogue partagé, dont un nommé « Account Review » avec la description vague « Aide pour les comptes ». Les utilisateurs se plaignent que l’agent le sélectionne rarement lorsqu’on lui demande de préparer un briefing exécutif QBR. Quelle est la correction la plus efficace ?',
    options: [
      {
        id: 'a',
        textEn: 'Write a specific, trigger-oriented Description stating what the Skill does and the exact situations/user intents when the agent should invoke it (e.g., preparing QBR briefings).',
        textFr: 'Rédiger une Description précise et orientée déclenchement indiquant ce que fait le Skill et les situations/intentions exactes où l’agent doit l’utiliser (ex. préparation de briefings QBR).',
      },
      {
        id: 'b',
        textEn: 'Delete the Description field so the agent reads all 15 full Instructions files on every single prompt.',
        textFr: 'Supprimer le champ Description afin que l’agent lise l’intégralité des 15 fichiers Instructions à chaque prompt.',
        whyWrongFr: 'La Description sert précisément au chargement progressif et au routage pertinent ; la supprimer dégrade fortement la sélection.',
        whyWrongEn: 'The Description enables accurate routing/selection; removing it harms skill discovery and wastes context.',
      },
      {
        id: 'c',
        textEn: 'Move the Skill into a private user folder without changing its text.',
        textFr: 'Déplacer le Skill dans un dossier utilisateur privé sans modifier son texte.',
        whyWrongFr: 'Rendre le Skill privé réduit son accessibilité sans améliorer la qualité sémantique de sa description.',
        whyWrongEn: 'Making a skill private reduces visibility without fixing its vague trigger description.',
      },
    ],
    correctOptionIds: ['a'],
    explanationFr:
      'L’agent choisit quel Skill charger en lisant d’abord le Name et la Description. Une bonne description est concise mais explicite sur le cas d’usage, les mots-clés/intentions et les limites (« quand l’utiliser / quand ne pas l’utiliser »).',
    explanationEn:
      'Agents rely on the Description to match a user’s request to the right Skill. Specific, intent-based descriptions dramatically improve automatic skill selection.',
    examReflexFr: 'Vous voyez « l’agent ne choisit pas le bon Skill / description vague » → Préciser quand et pourquoi utiliser le Skill dans la Description.',
    resourceRefId: 'res-d2-build-agent',
    videoTimestamp: '18:20',
  },
  {
    id: 'aif-d2-04',
    domainId: 'dom-ai-skills',
    objective: '3 Sources of AI Skills',
    type: 'single',
    selectCount: 1,
    difficulty: 'intermediate',
    promptEn:
      'A Center of Excellence wants to standardize AI Skills across multiple business units. What are the three typical sources from which teams obtain AI Skills?',
    promptFr:
      'Un Centre d’Excellence veut standardiser les AI Skills à travers plusieurs directions métier. Quelles sont les trois sources typiques dont les équipes tirent leurs AI Skills ?',
    options: [
      {
        id: 'a',
        textEn: 'Salesforce-provided (built-in) skills, partner/community/marketplace skills, and custom organization-authored skills.',
        textFr: 'Skills fournis par Salesforce (natifs), Skills partenaires/communautaires/marketplace, et Skills personnalisés rédigés en interne par l’organisation.',
      },
      {
        id: 'b',
        textEn: 'Only Apex triggers, Visualforce pages, and Lightning Web Components.',
        textFr: 'Uniquement des triggers Apex, des pages Visualforce et des Lightning Web Components.',
        whyWrongFr: 'Ce sont des artefacts de développement UI/backend, pas les trois sources d’AI Skills.',
        whyWrongEn: 'Those are platform code/UI artifacts, not the three sources of AI Skills.',
      },
      {
        id: 'c',
        textEn: 'Hardware security modules, DNS TXT records, and SMTP relay templates.',
        textFr: 'Modules HSM, enregistrements DNS TXT et modèles de relais SMTP.',
        whyWrongFr: 'Aucun rapport avec la provenance des AI Skills.',
        whyWrongEn: 'These infrastructure components are unrelated to AI Skill sources.',
      },
    ],
    correctOptionIds: ['a'],
    explanationFr:
      'Les 3 sources principales de Skills sont : (1) officiels/fournis par Salesforce, (2) partagés par des partenaires ou la communauté (écosystème/plugins), et (3) créés en interne pour refléter les processus propres à l’entreprise.',
    explanationEn:
      'Teams typically source AI Skills from Salesforce built-ins, partner/community ecosystems, and custom internal authoring tailored to proprietary processes.',
    examReflexFr: 'Vous voyez « 3 sources de Skills » → Salesforce / Partenaires-Communauté / Custom interne.',
    resourceRefId: 'res-d2-build-agent',
    videoTimestamp: '18:55',
  },
  {
    id: 'aif-d2-05',
    domainId: 'dom-ai-skills',
    objective: 'Sharing Skills via Repository or Plugin',
    type: 'single',
    selectCount: 1,
    difficulty: 'intermediate',
    promptEn:
      'A Sales Enablement team perfected a "MEDDPICC Deal Review" AI Skill and wants 120 architects, admins, and developers across regional squads to reuse, version, and update it safely. What is the recommended distribution approach?',
    promptFr:
      'Une équipe Sales Enablement a perfectionné un AI Skill « MEDDPICC Deal Review » et souhaite que 120 architectes, admins et développeurs répartis dans des équipes régionales le réutilisent, le versionnent et le mettent à jour de façon fiable. Quelle approche de distribution est recommandée ?',
    options: [
      {
        id: 'a',
        textEn: 'Package and share the Skill through a versioned repository or plugin distribution rather than pasting copies into private chats.',
        textFr: 'Packager et partager le Skill via un dépôt versionné (repository) ou une distribution par plugin plutôt que de coller des copies dans des chats privés.',
      },
      {
        id: 'b',
        textEn: 'Email screenshots of the Skill instructions to each regional manager.',
        textFr: 'Envoyer des captures d’écran des instructions du Skill par e-mail à chaque manager régional.',
        whyWrongFr: 'Des captures d’écran ne sont ni exploitables par les agents ni versionnables.',
        whyWrongEn: 'Screenshots cannot be loaded by agents or version-controlled.',
      },
      {
        id: 'c',
        textEn: 'Hard-code the full Skill text inside every user’s Salesforce profile description.',
        textFr: 'Coder en dur le texte complet du Skill dans la description du profil Salesforce de chaque utilisateur.',
        whyWrongFr: 'Le champ description d’un profil n’est pas un mécanisme de distribution ni de versionnement de Skills.',
        whyWrongEn: 'Profile descriptions are not a skill distribution or versioning mechanism.',
      },
    ],
    correctOptionIds: ['a'],
    explanationFr:
      'Le partage via dépôt (repository) versionné ou plugin garantit une source unique de vérité, une revue par les pairs et une mise à jour cohérente pour toutes les équipes.',
    explanationEn:
      'Sharing AI Skills via a versioned repository or plugin ensures governance, peer review, and consistent updates across teams.',
    examReflexFr: 'Vous voyez « diffuser/versionner un Skill à grande échelle » → Dépôt (repository) ou plugin.',
    resourceRefId: 'res-d2-build-agent',
    videoTimestamp: '19:20',
  },
  {
    id: 'aif-d2-06',
    domainId: 'dom-ai-skills',
    objective: 'Skills across Headless Toolkit, Slack, Coworker & Agentforce Vibes',
    type: 'single',
    selectCount: 1,
    difficulty: 'intermediate',
    promptEn:
      'Why are AI Skills considered portable across Salesforce AI surfaces such as the Headless Toolkit, Slack, Agentforce Coworker, and Agentforce Vibes?',
    promptFr:
      'Pourquoi les AI Skills sont-ils considérés comme portables entre les surfaces IA Salesforce telles que le Headless Toolkit, Slack, Agentforce Coworker et Agentforce Vibes ?',
    options: [
      {
        id: 'a',
        textEn: 'Because they encode reusable procedural guidance in a standardized, human-readable format that different compatible agents and environments can consume.',
        textFr: 'Parce qu’ils encodent une méthode réutilisable dans un format standardisé et lisible par l’humain, consommable par différents agents et environnements compatibles.',
      },
      {
        id: 'b',
        textEn: 'Because every Skill automatically compiles into a mobile iOS binary executable.',
        textFr: 'Parce que chaque Skill est automatiquement compilé en binaire exécutable mobile iOS.',
        whyWrongFr: 'Les Skills sont des artefacts d’instructions déclaratifs et portables, pas des binaires iOS.',
        whyWrongEn: 'Skills are declarative instruction artifacts, not compiled iOS binaries.',
      },
      {
        id: 'c',
        textEn: 'Because installing a Skill disables all security checks inside Slack and Coworker.',
        textFr: 'Parce que l’installation d’un Skill désactive tous les contrôles de sécurité dans Slack et Coworker.',
        whyWrongFr: 'La portabilité des Skills ne contourne jamais les contrôles de sécurité ou de droits.',
        whyWrongEn: 'Skill portability never bypasses security or permission enforcement.',
      },
    ],
    correctOptionIds: ['a'],
    explanationFr:
      'Une même méthodologie métier décrite sous forme de Skill peut guider de façon cohérente un développeur dans Agentforce Vibes, un commercial dans Slack, un collaborateur dans Agentforce Coworker ou un agent utilisant le Headless Toolkit.',
    explanationEn:
      'Standardized AI Skills allow the same procedural knowledge to guide agents consistently across the Headless Toolkit, Slack, Agentforce Coworker, and Agentforce Vibes.',
    examReflexFr: 'Vous voyez « réutiliser la même méthode dans Slack / Coworker / Vibes / Headless » → Portabilité des AI Skills.',
    resourceRefId: 'res-d2-sales',
    videoTimestamp: '19:45',
  },
  {
    id: 'aif-d2-07',
    domainId: 'dom-ai-skills',
    objective: 'Mandatory Human Validation',
    type: 'single',
    selectCount: 1,
    difficulty: 'tricky',
    promptEn:
      'A marketing manager downloads an external community AI Skill that drafts campaign briefs and proposes changes to customer segment definitions. What governance step is mandatory before enabling this Skill for the entire team?',
    promptFr:
      'Un responsable marketing télécharge un AI Skill communautaire externe qui rédige des briefs de campagne et propose des modifications de segments clients. Quelle étape de gouvernance est obligatoire avant de l’activer pour toute l’équipe ?',
    options: [
      {
        id: 'a',
        textEn: 'Human review, testing in a safe environment, and explicit validation of the Skill instructions and outputs before broad rollout.',
        textFr: 'Une revue humaine, des tests dans un environnement sûr et une validation explicite des instructions et des sorties du Skill avant un déploiement global.',
      },
      {
        id: 'b',
        textEn: 'Enable it directly in production for all marketers because community Skills are exempt from review.',
        textFr: 'L’activer directement en production pour tous les marketeurs car les Skills communautaires sont exemptés de revue.',
        whyWrongFr: 'Un Skill externe peut contenir des instructions obsolètes, biaisées ou risquées ; la validation humaine reste indispensable.',
        whyWrongEn: 'External skills can carry risky, outdated, or misaligned instructions and require human review.',
      },
      {
        id: 'c',
        textEn: 'Assign the Agentforce Coworker Admin permission set to every marketer.',
        textFr: 'Attribuer le permission set Agentforce Coworker Admin à chaque marketeur.',
        whyWrongFr: 'Attribuer des droits Admin à toute l’équipe viole le principe de moindre privilège.',
        whyWrongEn: 'Granting Admin permissions to everyone violates least privilege.',
      },
    ],
    correctOptionIds: ['a'],
    explanationFr:
      'Tout AI Skill — particulièrement d’origine externe ou communautaire — doit faire l’objet d’une revue humaine, d’une vérification des instructions et d’une validation des résultats avant déploiement.',
    explanationEn:
      'Human validation—reviewing instructions, testing behavior safely, and confirming accuracy—is essential before trusting any AI Skill in production.',
    examReflexFr: 'Vous voyez « Skill externe / généré par IA avant mise en prod » → Validation humaine obligatoire.',
    resourceRefId: 'res-d2-marketing',
    videoTimestamp: '20:10',
  },
  {
    id: 'aif-d2-08',
    domainId: 'dom-ai-skills',
    objective: 'Agentic Sales Cycle Use Case',
    type: 'single',
    selectCount: 1,
    difficulty: 'intermediate',
    promptEn:
      'During an agentic sales cycle powered by Headless 360, a rep asks their assistant to run the company’s standard qualification checklist, cross-check recent call notes, and produce next-step recommendations before updating the Opportunity stage. Which combination of capabilities enables this cleanly?',
    promptFr:
      'Au cours d’un cycle de vente agentique propulsé par Headless 360, un commercial demande à son assistant d’exécuter la check-list standard de qualification de l’entreprise, de croiser les notes d’appel récentes et de proposer les prochaines étapes avant de mettre à jour le stage de l’Opportunité. Quelle combinaison de capacités le permet proprement ?',
    options: [
      {
        id: 'a',
        textEn: 'Headless Toolkit/MCP to read and update CRM data under user permissions, paired with a qualification AI Skill instructing the exact methodology.',
        textFr: 'Headless Toolkit/MCP pour lire et mettre à jour les données CRM selon les droits utilisateur, associé à un AI Skill de qualification dictant la méthodologie exacte.',
      },
      {
        id: 'b',
        textEn: 'Only a Skill file with no connection to Salesforce objects or tools.',
        textFr: 'Uniquement un fichier Skill sans aucune connexion aux objets ni aux outils Salesforce.',
        whyWrongFr: 'Un Skill seul apporte la méthode mais ne peut pas lire ni modifier les Opportunités sans Connect (MCP/API).',
        whyWrongEn: 'A Skill alone provides guidance but cannot access or update live CRM records without Connect capabilities.',
      },
      {
        id: 'c',
        textEn: 'A static PDF checklist uploaded once a year to the company intranet.',
        textFr: 'Une check-list PDF statique publiée une fois par an sur l’intranet de l’entreprise.',
        whyWrongFr: 'Un PDF statique n’est ni orchestré ni relié dynamiquement aux données CRM de l’Opportunité.',
        whyWrongEn: 'A static PDF cannot execute live CRM checks or updates.',
      },
    ],
    correctOptionIds: ['a'],
    explanationFr:
      'C’est le duo gagnant : Connect (MCP/Headless Toolkit) donne accès aux données et actions en toute sécurité, tandis que Instruct (AI Skill) garantit que le commercial suit la méthodologie de qualification approuvée.',
    explanationEn:
      'Pairing governed MCP data/action access with an AI Skill ensures both live CRM accuracy and consistent adherence to the sales methodology.',
    examReflexFr: 'Vous voyez « données CRM live + check-list/méthode standard de vente » → MCP + AI Skill.',
    resourceRefId: 'res-d2-sales',
    videoTimestamp: '20:30',
  },
  {
    id: 'aif-d2-09',
    domainId: 'dom-ai-skills',
    objective: 'Headless Data Analytics Use Case',
    type: 'single',
    selectCount: 1,
    difficulty: 'intermediate',
    promptEn:
      'A business analyst builds an AI workflow that queries revenue metrics via headless tools and generates executive anomaly briefs. Executives complain that while the numbers are accurate, each brief defines "net retention" slightly differently. How should the analyst enforce a single analytical definition?',
    promptFr:
      'Un analyste métier crée un flux IA qui interroge les métriques de revenus via des outils headless et génère des notes d’anomalies pour la direction. Les dirigeants se plaignent que les chiffres sont exacts mais que chaque note définit la « rétention nette » légèrement différemment. Comment imposer une définition analytique unique ?',
    options: [
      {
        id: 'a',
        textEn: 'Capture the official KPI formula, comparison windows, and narrative structure inside a shared AI Skill reviewed by Finance.',
        textFr: 'Intégrer la formule KPI officielle, les fenêtres de comparaison et la structure de synthèse dans un AI Skill partagé validé par la Finance.',
      },
      {
        id: 'b',
        textEn: 'Ask every executive to memorize the formula and type it into every prompt manually.',
        textFr: 'Demander à chaque dirigeant de mémoriser la formule et de la saisir manuellement à chaque prompt.',
        whyWrongFr: 'S’appuyer sur la saisie manuelle recrée de la divergence et annule la valeur de la standardisation.',
        whyWrongEn: 'Manual prompting causes inconsistency and defeats standardization.',
      },
      {
        id: 'c',
        textEn: 'Revoke Dispatch Read-Only access from the analytics agent.',
        textFr: 'Révoquer l’accès Dispatch Read-Only de l’agent d’analyse.',
        whyWrongFr: 'Couper la lecture empêche l’agent de récupérer les chiffres alors que le problème porte sur la définition métier.',
        whyWrongEn: 'Revoking read access blocks data retrieval instead of standardizing the definition.',
      },
    ],
    correctOptionIds: ['a'],
    explanationFr:
      'Les définitions métier, formules KPI et règles de restitution analytique sont exactement le genre de savoir-faire procédural à encapsuler dans un AI Skill validé par les équipes métier.',
    explanationEn:
      'Encapsulating approved KPI definitions and reporting structure in a validated AI Skill guarantees consistent analytical insights.',
    examReflexFr: 'Vous voyez « chiffres justes mais définitions/formats variables d’une note à l’autre » → AI Skill partagé.',
    resourceRefId: 'res-d2-analytics',
    videoTimestamp: '20:48',
  },
  // Pilot (unscored) question for Domain 2
  {
    id: 'aif-d2-p1',
    domainId: 'dom-ai-skills',
    objective: 'Pilot — Building Agents via Conversation',
    type: 'single',
    selectCount: 1,
    difficulty: 'foundational',
    promptEn:
      '[Pilot] An admin uses a guided conversational workflow to create a new agent for case triage. Why should they still review the generated instructions and test edge cases before enabling the agent for support reps?',
    promptFr:
      '[Pilote] Un administrateur utilise un flux conversationnel guidé pour créer un nouvel agent de tri des tickets (Cases). Pourquoi doit-il tout de même relire les instructions générées et tester les cas limites avant de l’ouvrir aux agents de support ?',
    options: [
      {
        id: 'a',
        textEn: 'To verify alignment with escalation policies, tone, and edge-case handling through human validation.',
        textFr: 'Pour vérifier l’alignement avec les politiques d’escalade, le ton et la gestion des cas limites via une validation humaine.',
      },
      {
        id: 'b',
        textEn: 'Because conversational builders automatically delete Case records unless reviewed within 24 hours.',
        textFr: 'Parce que les constructeurs conversationnels suppriment automatiquement les Cases sans revue sous 24 heures.',
        whyWrongFr: 'Les outils conversationnels ne suppriment pas automatiquement les données CRM.',
        whyWrongEn: 'Conversational builders do not auto-delete CRM records.',
      },
      {
        id: 'c',
        textEn: 'Because Case records cannot be queried via Metadata Grounding.',
        textFr: 'Parce que les enregistrements Case ne peuvent pas être interrogés via Metadata Grounding.',
        whyWrongFr: 'Les objets standards comme Case sont parfaitement pris en charge par Metadata Grounding.',
        whyWrongEn: 'Standard objects like Case are fully supported by Metadata Grounding.',
      },
    ],
    correctOptionIds: ['a'],
    explanationFr:
      'Même lorsqu’un agent ou un Skill est généré par conversation, la validation humaine garantit la conformité métier et la qualité sur les cas limites.',
    explanationEn:
      'Human validation remains mandatory even for conversationally generated agents or skills to catch policy gaps and edge cases.',
    examReflexFr: 'Vous voyez « agent/skill généré par conversation » → Relire et tester (validation humaine).',
    resourceRefId: 'res-d2-build-agent',
    videoTimestamp: '21:05',
    isUnscoredPilot: true,
  },
];
