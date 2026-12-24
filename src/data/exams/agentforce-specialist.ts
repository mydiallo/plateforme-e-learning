import type { ExamDefinition } from '../../types/exam';

export const agentforceSpecialistExam: ExamDefinition = {
  id: 'sf-agentforce-specialist-template',
  title: 'Salesforce Certified Agentforce Specialist',
  shortCode: 'AGENTFORCE',
  release: 'Template Démo',
  audience: 'Admins, Consultants, Architectes & Développeurs Salesforce',
  descriptionFr:
    'Certification de démonstration illustrant l’extensibilité multi-certifications et la prise en charge native des questions à choix multiples (checkboxes « Choose 2 / Choose 3 »).',
  badgeColor: '#032D60',
  durationMinutes: 105,
  passingScorePercent: 73,
  scoredQuestionCount: 60,
  unscoredQuestionCount: 5,
  defaultOptionCount: 4,
  officialGuideUrl: 'https://trailhead.salesforce.com/en/credentials/agentforcespecialist',
  officialTrailUrl: 'https://trailhead.salesforce.com/content/learn/trails/become-an-agentblazer-champion',
  globalResources: [
    {
      id: 'res-afs-guide',
      title: 'Page officielle Salesforce — Agentforce Specialist',
      url: 'https://trailhead.salesforce.com/en/credentials/agentforcespecialist',
      type: 'guide',
    },
  ],
  domains: [
    {
      id: 'afs-prompt',
      name: 'Prompt Engineering',
      shortName: 'Prompts',
      weightPercent: 30,
      objectives: ['Créer et gérer des Prompt Templates', 'Ancrer les prompts sur les données CRM & Data Cloud'],
      resources: [
        {
          id: 'res-afs-prompt',
          title: 'Trailhead — Prompt Builder',
          url: 'https://trailhead.salesforce.com/content/learn/trails/become-an-agentblazer-champion',
          type: 'trailhead',
        },
      ],
    },
    {
      id: 'afs-concepts',
      name: 'Agentforce Concepts',
      shortName: 'Concepts',
      weightPercent: 30,
      objectives: ['Atlas Reasoning Engine', 'Topics, Actions & Guardrails'],
      resources: [
        {
          id: 'res-afs-concepts',
          title: 'Trailhead — Agentforce Basics',
          url: 'https://trailhead.salesforce.com/content/learn/trails/become-an-agentblazer-champion',
          type: 'trailhead',
        },
      ],
    },
    {
      id: 'afs-data',
      name: 'Agentforce and Data Cloud',
      shortName: 'Data Cloud',
      weightPercent: 20,
      objectives: ['Retrievers & Grounding non structuré', 'Search Index & Chunking'],
      resources: [
        {
          id: 'res-afs-data',
          title: 'Trailhead — Data Cloud Grounding',
          url: 'https://trailhead.salesforce.com/content/learn/trails/become-an-agentblazer-champion',
          type: 'trailhead',
        },
      ],
    },
    {
      id: 'afs-service',
      name: 'Agentforce and Service Cloud',
      shortName: 'Service Cloud',
      weightPercent: 10,
      objectives: ['Agentforce Service Agent', 'Escalade vers un agent humain'],
      resources: [
        {
          id: 'res-afs-service',
          title: 'Trailhead — Service Agent',
          url: 'https://trailhead.salesforce.com/content/learn/trails/become-an-agentblazer-champion',
          type: 'trailhead',
        },
      ],
    },
    {
      id: 'afs-sales',
      name: 'Agentforce and Sales Cloud',
      shortName: 'Sales Cloud',
      weightPercent: 10,
      objectives: ['Agentforce SDR & Sales Coach'],
      resources: [
        {
          id: 'res-afs-sales',
          title: 'Trailhead — Sales Agent',
          url: 'https://trailhead.salesforce.com/content/learn/trails/become-an-agentblazer-champion',
          type: 'trailhead',
        },
      ],
    },
  ],
  questions: [
    {
      id: 'afs-q1',
      domainId: 'afs-prompt',
      objective: 'Prompt Template Types',
      type: 'multiple',
      selectCount: 2,
      difficulty: 'intermediate',
      promptEn:
        'A Salesforce admin wants to populate a custom field on Case directly with an AI-generated summary and also draft personalized outbound emails for Sales reps. Which two Prompt Template types should the admin configure? (Choose 2.)',
      promptFr:
        'Un admin Salesforce veut remplir un champ personnalisé sur Case avec un résumé généré par IA et aussi rédiger des e-mails sortants personnalisés pour les commerciaux. Quels deux types de Prompt Template doit-il configurer ? (Choisissez 2 réponses.)',
      options: [
        {
          id: 'a',
          textEn: 'Field Generation prompt template',
          textFr: 'Prompt template Field Generation (Génération de champ)',
        },
        {
          id: 'b',
          textEn: 'Sales Email prompt template',
          textFr: 'Prompt template Sales Email',
        },
        {
          id: 'c',
          textEn: 'Record Prioritization batch template',
          textFr: 'Template batch Record Prioritization',
          whyWrongFr: 'Ce type de template n’existe pas dans Prompt Builder.',
          whyWrongEn: 'Record Prioritization batch template does not exist in Prompt Builder.',
        },
        {
          id: 'd',
          textEn: 'Apex Trigger template',
          textFr: 'Template Apex Trigger',
          whyWrongFr: 'Les triggers Apex ne sont pas des types de Prompt Template.',
          whyWrongEn: 'Apex Triggers are not a Prompt Template type.',
        },
      ],
      correctOptionIds: ['a', 'b'],
      explanationFr:
        'Field Generation alimente directement un champ Salesforce depuis une page Lightning, et Sales Email rédige des e-mails commerciaux personnalisés ancrés sur le CRM.',
      explanationEn:
        'Field Generation populates Salesforce fields inline, while Sales Email drafts grounded outbound sales emails.',
      examReflexFr: 'Vous voyez « remplir un champ CRM + rédiger un e-mail commercial » → Field Generation + Sales Email.',
      resourceRefId: 'res-afs-prompt',
    },
    {
      id: 'afs-q2',
      domainId: 'afs-concepts',
      objective: 'Core Agent Building Blocks',
      type: 'multiple',
      selectCount: 3,
      difficulty: 'foundational',
      promptEn:
        'Which three core elements define what an Agentforce agent can handle, how it decides to act, and what boundaries it must follow? (Choose 3.)',
      promptFr:
        'Quels trois éléments fondamentaux définissent ce qu’un agent Agentforce peut traiter, comment il agit et quelles limites il doit respecter ? (Choisissez 3 réponses.)',
      options: [
        { id: 'a', textEn: 'Topics', textFr: 'Topics (Sujets)' },
        { id: 'b', textEn: 'Instructions & Guardrails', textFr: 'Instructions & Guardrails (Garde-fous)' },
        { id: 'c', textEn: 'Actions (Flows, Apex, Prompt Templates)', textFr: 'Actions (Flows, Apex, Prompt Templates)' },
        {
          id: 'd',
          textEn: 'Visualforce Page Layouts',
          textFr: 'Mises en page Visualforce',
          whyWrongFr: 'Visualforce est une technologie UI legacy sans lien avec la logique d’un agent Agentforce.',
          whyWrongEn: 'Visualforce is legacy UI technology, not an agent definition component.',
        },
      ],
      correctOptionIds: ['a', 'b', 'c'],
      explanationFr:
        'Un agent Agentforce est structuré autour de Topics (périmètres métier), d’Instructions/Guardrails (règles et limites) et d’Actions (capacités exécutables).',
      explanationEn:
        'Agentforce agents combine Topics (intent scopes), Instructions/Guardrails (behavior and boundaries), and Actions (executable capabilities).',
      examReflexFr: 'Vous voyez « 3 briques de définition d’un agent Agentforce » → Topics + Instructions/Guardrails + Actions.',
      resourceRefId: 'res-afs-concepts',
    },
    {
      id: 'afs-q3',
      domainId: 'afs-data',
      objective: 'Unstructured Data Grounding',
      type: 'single',
      selectCount: 1,
      difficulty: 'intermediate',
      promptEn:
        'A support organization uploads 2,000 troubleshooting PDFs into Data Cloud and wants an agent to cite relevant excerpts when answering customer questions. What mechanism bridges unstructured PDFs into Prompt Builder or Agentforce?',
      promptFr:
        'Une organisation support charge 2 000 PDF de dépannage dans Data Cloud et veut qu’un agent cite les extraits pertinents pour répondre aux clients. Quel mécanisme relie les PDF non structurés à Prompt Builder ou Agentforce ?',
      options: [
        { id: 'a', textEn: 'Data Cloud Search Index and Retriever', textFr: 'Search Index et Retriever Data Cloud' },
        {
          id: 'b',
          textEn: 'Static formula field on Case',
          textFr: 'Champ formule statique sur Case',
          whyWrongFr: 'Un champ formule ne peut pas indexer ni rechercher sémantiquement 2 000 PDF.',
          whyWrongEn: 'Formula fields cannot perform semantic retrieval over PDFs.',
        },
        {
          id: 'c',
          textEn: 'Email-to-Case routing address',
          textFr: 'Adresse de routage Email-to-Case',
          whyWrongFr: 'Email-to-Case crée des tickets à partir d’e-mails et ne fait pas de RAG sur des PDF.',
          whyWrongEn: 'Email-to-Case ingests inbound emails into Cases, not RAG retrieval.',
        },
      ],
      correctOptionIds: ['a'],
      explanationFr:
        'Un Search Index découpe et vectorise les documents non structurés, puis un Retriever injecte dynamiquement les passages pertinents dans le prompt de l’agent.',
      explanationEn:
        'Search Indexes chunk and vectorize unstructured content, and Retrievers fetch relevant excerpts at runtime for grounding.',
      examReflexFr: 'Vous voyez « PDF/documents non structurés + citations dans Agentforce » → Search Index + Retriever.',
      resourceRefId: 'res-afs-data',
    },
    {
      id: 'afs-q4',
      domainId: 'afs-service',
      objective: 'Escalation to Human Agent',
      type: 'single',
      selectCount: 1,
      difficulty: 'foundational',
      promptEn:
        'When an Agentforce Service Agent encounters a sensitive billing dispute that requires empathy and manual refund approval, what best practice should the Topic instructions enforce?',
      promptFr:
        'Lorsqu’un Agentforce Service Agent rencontre un litige de facturation sensible nécessitant de l’empathie et une validation manuelle de remboursement, quelle bonne pratique les instructions du Topic doivent-elles imposer ?',
      options: [
        {
          id: 'a',
          textEn: 'Graceful escalation to a live human support agent with conversation context.',
          textFr: 'Une escalade fluide vers un agent de support humain en transmettant le contexte de la conversation.',
        },
        {
          id: 'b',
          textEn: 'Close the chat immediately without creating a Case.',
          textFr: 'Fermer immédiatement le chat sans créer de Case.',
          whyWrongFr: 'Fermer le chat sans résolution dégrade gravement l’expérience client.',
          whyWrongEn: 'Ending the session abruptly harms customer experience.',
        },
        {
          id: 'c',
          textEn: 'Approve an unlimited refund automatically without policy checks.',
          textFr: 'Approuver un remboursement illimité automatiquement sans vérification de politique.',
          whyWrongFr: 'Un remboursement sans garde-fou expose l’entreprise à un risque financier.',
          whyWrongEn: 'Unchecked refunds violate financial guardrails.',
        },
      ],
      correctOptionIds: ['a'],
      explanationFr:
        'Un bon Service Agent connaît ses limites et escalade vers un humain (avec résumé et historique) lorsque la politique ou la sensibilité l’exige.',
      explanationEn:
        'Service Agents should gracefully escalate sensitive or policy-bound cases to human agents with full context.',
      examReflexFr: 'Vous voyez « litige sensible / hors politique » → Escalade vers agent humain avec contexte.',
      resourceRefId: 'res-afs-service',
    },
    {
      id: 'afs-q5',
      domainId: 'afs-sales',
      objective: 'Sales Coach vs SDR',
      type: 'single',
      selectCount: 1,
      difficulty: 'intermediate',
      promptEn:
        'A VP of Sales wants Account Executives to practice handling pricing objections in realistic role-play sessions tied to specific open Opportunities before big customer calls. Which Agentforce agent fits best?',
      promptFr:
        'Un VP Sales veut que les Account Executives s’entraînent à gérer les objections tarifaires lors de jeux de rôle réalistes liés à des Opportunités ouvertes avant de grands rendez-vous clients. Quel agent Agentforce convient le mieux ?',
      options: [
        { id: 'a', textEn: 'Agentforce Sales Coach', textFr: 'Agentforce Sales Coach' },
        {
          id: 'b',
          textEn: 'Agentforce Service Agent',
          textFr: 'Agentforce Service Agent',
          whyWrongFr: 'Service Agent gère le support client entrant, pas le coaching commercial par jeu de rôle.',
          whyWrongEn: 'Service Agent handles external customer support rather than internal AE role-play coaching.',
        },
        {
          id: 'c',
          textEn: 'Agentforce SDR Agent',
          textFr: 'Agentforce SDR Agent',
          whyWrongFr: 'SDR Agent automatise l’engagement initial et la qualification des leads entrants, pas le coaching sur les objections.',
          whyWrongEn: 'SDR Agent engages and qualifies leads rather than coaching AEs in role-play.',
        },
      ],
      correctOptionIds: ['a'],
      explanationFr:
        'Agentforce Sales Coach aide les commerciaux à s’entraîner (role-play et feedback sur les appels) sur leurs vraies Opportunités.',
      explanationEn:
        'Sales Coach provides opportunity-grounded role-play practice and actionable feedback for reps.',
      examReflexFr: 'Vous voyez « entraînement / jeu de rôle sur objections d’une Opportunité » → Sales Coach.',
      resourceRefId: 'res-afs-sales',
    },
    {
      id: 'afs-q6',
      domainId: 'afs-prompt',
      objective: 'Einstein Trust Layer',
      type: 'multiple',
      selectCount: 2,
      difficulty: 'tricky',
      promptEn:
        'Which two protections are provided by the Einstein Trust Layer when Prompt Builder sends grounded CRM data to an external LLM? (Choose 2.)',
      promptFr:
        'Quelles deux protections sont fournies par l’Einstein Trust Layer lorsque Prompt Builder envoie des données CRM ancrées à un LLM externe ? (Choisissez 2 réponses.)',
      options: [
        { id: 'a', textEn: 'Zero data retention agreement with external LLM providers', textFr: 'Accord de zéro rétention des données avec les fournisseurs LLM externes' },
        { id: 'b', textEn: 'Dynamic data masking of sensitive PII fields', textFr: 'Masquage dynamique des données personnelles sensibles (PII)' },
        {
          id: 'c',
          textEn: 'Permanent publication of prompts in a public forum',
          textFr: 'Publication permanente des prompts sur un forum public',
          whyWrongFr: 'L’Einstein Trust Layer vise à protéger la confidentialité, jamais à publier les prompts.',
          whyWrongEn: 'The Trust Layer protects privacy; it never publishes prompts publicly.',
        },
        {
          id: 'd',
          textEn: 'Automatic deletion of source Salesforce Accounts',
          textFr: 'Suppression automatique des Comptes Salesforce sources',
          whyWrongFr: 'Le masquage est réversible côté réponse et ne supprime aucune donnée CRM source.',
          whyWrongEn: 'Masking never deletes source CRM records.',
        },
      ],
      correctOptionIds: ['a', 'b'],
      explanationFr:
        'L’Einstein Trust Layer inclut notamment la zéro rétention chez le fournisseur LLM et le masquage dynamique des PII avant l’envoi du prompt.',
      explanationEn:
        'Key Einstein Trust Layer safeguards include zero data retention with LLM providers and dynamic PII data masking.',
      examReflexFr: 'Vous voyez « sécurité des prompts envoyés au LLM externe » → Zero Data Retention + Data Masking.',
      resourceRefId: 'res-afs-prompt',
    },
    {
      id: 'afs-q7',
      domainId: 'afs-concepts',
      objective: 'Atlas Reasoning Engine',
      type: 'single',
      selectCount: 1,
      difficulty: 'intermediate',
      promptEn:
        'Which component inside Agentforce evaluates the user’s goal, selects the relevant Topic and Actions, inspects intermediate outputs, and loops until it reaches a grounded answer?',
      promptFr:
        'Quel composant au cœur d’Agentforce évalue l’objectif utilisateur, sélectionne le Topic et les Actions pertinents, inspecte les résultats intermédiaires et boucle jusqu’à produire une réponse ancrée ?',
      options: [
        { id: 'a', textEn: 'Atlas Reasoning Engine', textFr: 'Atlas Reasoning Engine' },
        {
          id: 'b',
          textEn: 'Lightning App Builder',
          textFr: 'Lightning App Builder',
          whyWrongFr: 'Lightning App Builder permet de concevoir des pages UI par glisser-déposer.',
          whyWrongEn: 'Lightning App Builder builds UI pages, not autonomous agent reasoning loops.',
        },
        {
          id: 'c',
          textEn: 'Change Sets',
          textFr: 'Change Sets',
          whyWrongFr: 'Les Change Sets servent au déploiement de métadonnées entre orgs.',
          whyWrongEn: 'Change Sets move metadata between orgs.',
        },
      ],
      correctOptionIds: ['a'],
      explanationFr:
        'L’Atlas Reasoning Engine est le moteur d’orchestration/raisonnement d’Agentforce chargé d’évaluer l’intention, planifier et vérifier les étapes.',
      explanationEn:
        'The Atlas Reasoning Engine plans, selects Topics/Actions, evaluates results, and iterates to produce grounded responses.',
      examReflexFr: 'Vous voyez « moteur qui planifie / choisit Topics & Actions / boucle » → Atlas Reasoning Engine.',
      resourceRefId: 'res-afs-concepts',
    },
    {
      id: 'afs-q8',
      domainId: 'afs-data',
      objective: 'Structured vs Unstructured Grounding',
      type: 'single',
      selectCount: 1,
      difficulty: 'foundational',
      promptEn:
        'Which grounding method is best suited for pulling structured live fields such as Account Annual Revenue and Open Case Count into a Prompt Template?',
      promptFr:
        'Quelle méthode de grounding est la plus adaptée pour injecter des champs structurés en temps réel comme le chiffre d’affaires annuel d’un Compte et le nombre de Cases ouverts dans un Prompt Template ?',
      options: [
        {
          id: 'a',
          textEn: 'Merge fields, Related Lists, or Flow/Apex resources linked directly to the CRM record.',
          textFr: 'Merge fields, listes associées ou ressources Flow/Apex reliées directement à l’enregistrement CRM.',
        },
        {
          id: 'b',
          textEn: 'Manual screenshot OCR uploaded once per quarter.',
          textFr: 'OCR manuel de captures d’écran importées une fois par trimestre.',
          whyWrongFr: 'Une approche trimestrielle par capture d’écran ne fournit pas de données structurées temps réel.',
          whyWrongEn: 'Quarterly screenshots do not supply live structured CRM values.',
        },
        {
          id: 'c',
          textEn: 'Unverified web scraping of competitor blogs.',
          textFr: 'Scraping web non vérifié de blogs concurrents.',
          whyWrongFr: 'Les données CRM internes doivent venir directement des enregistrements Salesforce autorisés.',
          whyWrongEn: 'Internal CRM metrics must come from authorized Salesforce records.',
        },
      ],
      correctOptionIds: ['a'],
      explanationFr:
        'Pour les données CRM structurées, utilisez les merge fields, listes associées, Flows ou Apex dans Prompt Builder afin de garantir des valeurs fraîches et gouvernées.',
      explanationEn:
        'Use merge fields, related lists, Flows, or Apex to ground structured live CRM fields in Prompt Templates.',
      examReflexFr: 'Vous voyez « champs structurés live d’un record dans un Prompt » → Merge fields / Flow / Apex.',
      resourceRefId: 'res-afs-data',
    },
  ],
};
