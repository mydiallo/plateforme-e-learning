import type {
  ExamDefinition,
  ExamDomain,
  ExamQuestion,
  QuestionDifficulty,
  QuestionOption,
} from '../types/exam';
import { triggerDownload } from './storage';

export interface ImportValidationResult {
  valid: boolean;
  exam?: ExamDefinition;
  errors: string[];
  warnings: string[];
}

function parseCsvLine(line: string): string[] {
  const result: string[] = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (inQuotes) {
      if (ch === '"' && line[i + 1] === '"') {
        current += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        current += ch;
      }
    } else {
      if (ch === '"') {
        inQuotes = true;
      } else if (ch === ',') {
        result.push(current.trim());
        current = '';
      } else {
        current += ch;
      }
    }
  }
  result.push(current.trim());
  return result;
}

export function validateExamDefinition(raw: unknown): ImportValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  if (!raw || typeof raw !== 'object') {
    return { valid: false, errors: ['Le contenu JSON doit être un objet racine valide.'], warnings };
  }

  const obj = raw as Partial<ExamDefinition>;

  if (!obj.title || typeof obj.title !== 'string') {
    errors.push('Champ obligatoire manquant : "title" (chaîne de caractères).');
  }
  if (!obj.shortCode || typeof obj.shortCode !== 'string') {
    errors.push('Champ obligatoire manquant : "shortCode" (ex. "PDI", "DATA-CLOUD").');
  }
  if (!Array.isArray(obj.domains) || obj.domains.length === 0) {
    errors.push('Champ obligatoire manquant ou vide : "domains" (au moins 1 domaine).');
  }
  if (!Array.isArray(obj.questions) || obj.questions.length === 0) {
    errors.push('Champ obligatoire manquant ou vide : "questions" (au moins 1 question).');
  }

  if (errors.length > 0) {
    return { valid: false, errors, warnings };
  }

  const domains = obj.domains as ExamDomain[];
  const domainIds = new Set(domains.map((d) => d.id));
  const weightSum = domains.reduce((acc, d) => acc + (Number(d.weightPercent) || 0), 0);
  if (Math.abs(weightSum - 100) > 2) {
    warnings.push(`La somme des pondérations de domaines vaut ${weightSum} % (100 % recommandé).`);
  }

  const validQuestions: ExamQuestion[] = [];
  (obj.questions as Partial<ExamQuestion>[]).forEach((q, idx) => {
    const label = `Question #${idx + 1} (${q.id || 'sans-id'})`;
    if (!q.domainId || !domainIds.has(q.domainId)) {
      errors.push(`${label} : domainId "${q.domainId}" introuvable dans domains.`);
      return;
    }
    if (!q.promptEn && !q.promptFr) {
      errors.push(`${label} : promptEn ou promptFr requis.`);
      return;
    }
    if (!Array.isArray(q.options) || q.options.length < 2) {
      errors.push(`${label} : au moins 2 options sont requises.`);
      return;
    }
    if (!Array.isArray(q.correctOptionIds) || q.correctOptionIds.length === 0) {
      errors.push(`${label} : correctOptionIds doit contenir au moins 1 id.`);
      return;
    }

    const optIds = new Set(q.options.map((o) => o.id));
    const missingCorrect = q.correctOptionIds.filter((cid) => !optIds.has(cid));
    if (missingCorrect.length > 0) {
      errors.push(`${label} : réponse(s) correcte(s) inconnue(s) : ${missingCorrect.join(', ')}.`);
      return;
    }

    const type = q.type === 'multiple' || q.correctOptionIds.length > 1 ? 'multiple' : 'single';
    validQuestions.push({
      id: q.id || `imp-q-${idx + 1}`,
      domainId: q.domainId,
      objective: q.objective || 'Objectif général',
      type,
      selectCount: q.selectCount || q.correctOptionIds.length,
      difficulty: (['foundational', 'intermediate', 'tricky'].includes(q.difficulty || '')
        ? q.difficulty
        : 'intermediate') as QuestionDifficulty,
      promptEn: q.promptEn || q.promptFr || '',
      promptFr: q.promptFr || q.promptEn || '',
      options: q.options.map((o) => ({
        id: o.id,
        textEn: o.textEn || o.textFr || '',
        textFr: o.textFr || o.textEn || '',
        whyWrongFr: o.whyWrongFr,
        whyWrongEn: o.whyWrongEn,
      })),
      correctOptionIds: q.correctOptionIds,
      explanationFr: q.explanationFr || q.explanationEn || 'Explication non fournie.',
      explanationEn: q.explanationEn || q.explanationFr || 'No explanation provided.',
      examReflexFr: q.examReflexFr || 'Relisez les mots-clés du scénario pour identifier le bon concept Salesforce.',
      resourceRefId: q.resourceRefId || domains.find((d) => d.id === q.domainId)?.resources[0]?.id || '',
      resourceUrlOverride: q.resourceUrlOverride,
      videoTimestamp: q.videoTimestamp,
      isUnscoredPilot: Boolean(q.isUnscoredPilot),
    });
  });

  if (errors.length > 0) {
    return { valid: false, errors, warnings };
  }

  const slug = (obj.id || `custom-${obj.shortCode!.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now()}`)
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-');

  const exam: ExamDefinition = {
    id: slug,
    title: obj.title!,
    shortCode: obj.shortCode!.toUpperCase(),
    release: obj.release || 'Importé',
    audience: obj.audience || 'Spécialistes Salesforce',
    descriptionFr: obj.descriptionFr || `Certification importée (${validQuestions.length} questions).`,
    badgeColor: obj.badgeColor || '#0176D3',
    durationMinutes: Number(obj.durationMinutes) || Math.max(15, Math.round(validQuestions.length * 1.75)),
    passingScorePercent: Number(obj.passingScorePercent) || 65,
    scoredQuestionCount:
      Number(obj.scoredQuestionCount) || validQuestions.filter((q) => !q.isUnscoredPilot).length,
    unscoredQuestionCount: validQuestions.filter((q) => q.isUnscoredPilot).length,
    defaultOptionCount: Number(obj.defaultOptionCount) || validQuestions[0]?.options.length || 3,
    officialGuideUrl: obj.officialGuideUrl || 'https://trailhead.salesforce.com/en/credentials/administratoroverview',
    officialTrailUrl: obj.officialTrailUrl || 'https://trailhead.salesforce.com/',
    notebookUrl: obj.notebookUrl,
    globalResources: Array.isArray(obj.globalResources) ? obj.globalResources : [],
    domains: domains.map((d) => ({
      id: d.id,
      name: d.name,
      shortName: d.shortName || d.name.slice(0, 18),
      weightPercent: Number(d.weightPercent) || Math.round(100 / domains.length),
      objectives: Array.isArray(d.objectives) ? d.objectives : [],
      resources: Array.isArray(d.resources) ? d.resources : [],
    })),
    questions: validQuestions,
    isCustom: true,
  };

  return { valid: true, exam, errors, warnings };
}

export function parseImportInput(
  rawText: string,
  meta?: { title?: string; shortCode?: string; passingScorePercent?: number; durationMinutes?: number }
): ImportValidationResult {
  const trimmed = rawText.trim();
  if (!trimmed) {
    return { valid: false, errors: ['Le contenu à importer est vide.'], warnings: [] };
  }

  // Try JSON first
  if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
    try {
      const parsed = JSON.parse(trimmed);
      return validateExamDefinition(parsed);
    } catch (err) {
      return {
        valid: false,
        errors: [`Erreur de syntaxe JSON : ${(err as Error).message}`],
        warnings: [],
      };
    }
  }

  // Parse CSV (NotebookLM / Excel export)
  const lines = trimmed.split(/\r?\n/).filter((l) => l.trim().length > 0);
  if (lines.length < 2) {
    return {
      valid: false,
      errors: ['Le CSV doit contenir une ligne d’en-tête et au moins une question.'],
      warnings: [],
    };
  }

  const headers = parseCsvLine(lines[0]).map((h) => h.trim());
  const idx = (name: string) =>
    headers.findIndex((h) => h.toLowerCase() === name.toLowerCase());

  const requiredCols = ['domainName', 'promptEn', 'optionA_En', 'optionB_En', 'correctOptions'];
  const missingCols = requiredCols.filter((c) => idx(c) === -1);
  if (missingCols.length > 0) {
    return {
      valid: false,
      errors: [
        `Colonnes CSV manquantes : ${missingCols.join(', ')}. Téléchargez le modèle CSV pour vérifier les en-têtes.`,
      ],
      warnings: [],
    };
  }

  const domainsMap = new Map<string, ExamDomain>();
  const questions: ExamQuestion[] = [];
  const warnings: string[] = [];

  for (let r = 1; r < lines.length; r++) {
    const cols = parseCsvLine(lines[r]);
    const get = (colName: string) => {
      const i = idx(colName);
      return i >= 0 ? (cols[i] || '').trim() : '';
    };

    const domainName = get('domainName') || 'Général';
    const domainId =
      get('domainId') ||
      `dom-${domainName.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 24)}`;
    const weight = Number(get('domainWeight')) || 0;
    const resUrl = get('resourceUrl');
    const resTitle = get('resourceTitle') || `Ressource — ${domainName}`;

    if (!domainsMap.has(domainId)) {
      domainsMap.set(domainId, {
        id: domainId,
        name: domainName,
        shortName: domainName.slice(0, 18),
        weightPercent: weight,
        objectives: [],
        resources: resUrl
          ? [{ id: `res-${domainId}`, title: resTitle, url: resUrl, type: 'guide' }]
          : [],
      });
    }

    const options: QuestionOption[] = [];
    (['A', 'B', 'C', 'D'] as const).forEach((letter) => {
      const en = get(`option${letter}_En`);
      const fr = get(`option${letter}_Fr`);
      if (en || fr) {
        options.push({
          id: letter.toLowerCase(),
          textEn: en || fr,
          textFr: fr || en,
        });
      }
    });

    if (options.length < 2) {
      warnings.push(`Ligne ${r + 1} ignorée : moins de 2 options renseignées.`);
      continue;
    }

    const correctRaw = get('correctOptions')
      .toLowerCase()
      .split(/[;|,/\s]+/)
      .map((s) => s.trim())
      .filter(Boolean);

    const type: 'single' | 'multiple' =
      get('type').toLowerCase() === 'multiple' || correctRaw.length > 1 ? 'multiple' : 'single';

    questions.push({
      id: get('id') || `csv-q-${r}`,
      domainId,
      objective: get('objective') || domainName,
      type,
      selectCount: Number(get('selectCount')) || correctRaw.length || 1,
      difficulty: (['foundational', 'intermediate', 'tricky'].includes(get('difficulty').toLowerCase())
        ? get('difficulty').toLowerCase()
        : 'intermediate') as QuestionDifficulty,
      promptEn: get('promptEn') || get('promptFr'),
      promptFr: get('promptFr') || get('promptEn'),
      options,
      correctOptionIds: correctRaw,
      explanationFr: get('explanationFr') || get('explanationEn') || 'Explication non fournie.',
      explanationEn: get('explanationEn') || get('explanationFr') || 'No explanation provided.',
      examReflexFr: get('examReflexFr') || 'Identifiez le mot-clé déterminant du scénario.',
      resourceRefId: `res-${domainId}`,
      resourceUrlOverride: resUrl || undefined,
    });
  }

  const domains = Array.from(domainsMap.values());
  // Auto-balance missing weights
  if (domains.every((d) => d.weightPercent === 0) && domains.length > 0) {
    const even = Math.round(100 / domains.length);
    domains.forEach((d, idxD) => {
      d.weightPercent = idxD === domains.length - 1 ? 100 - even * (domains.length - 1) : even;
    });
  }

  const candidate: ExamDefinition = {
    id: `csv-${(meta?.shortCode || 'custom').toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now()}`,
    title: meta?.title || 'Certification importée (CSV)',
    shortCode: (meta?.shortCode || 'CUSTOM').toUpperCase(),
    release: 'CSV Import',
    audience: 'Import NotebookLM / Excel',
    descriptionFr: `Pack importé depuis CSV contenant ${questions.length} questions réparties sur ${domains.length} domaine(s).`,
    badgeColor: '#0176D3',
    durationMinutes: meta?.durationMinutes || Math.max(15, Math.round(questions.length * 1.75)),
    passingScorePercent: meta?.passingScorePercent || 65,
    scoredQuestionCount: questions.length,
    unscoredQuestionCount: 0,
    defaultOptionCount: questions[0]?.options.length || 3,
    officialGuideUrl: 'https://trailhead.salesforce.com/',
    officialTrailUrl: 'https://trailhead.salesforce.com/',
    globalResources: [],
    domains,
    questions,
    isCustom: true,
  };

  return validateExamDefinition(candidate);
}

export function downloadSampleJsonTemplate(): void {
  const sample = {
    id: 'sf-data-cloud-custom-sample',
    title: 'Salesforce Certified Data Cloud Consultant (Exemple)',
    shortCode: 'DATACLOUD',
    release: 'Custom JSON',
    audience: 'Consultants & Architectes Data Cloud',
    descriptionFr: 'Modèle JSON prêt à personnaliser depuis NotebookLM ou vos notes.',
    badgeColor: '#032D60',
    durationMinutes: 30,
    passingScorePercent: 62,
    scoredQuestionCount: 2,
    unscoredQuestionCount: 0,
    defaultOptionCount: 3,
    officialGuideUrl: 'https://trailhead.salesforce.com/',
    officialTrailUrl: 'https://trailhead.salesforce.com/',
    globalResources: [],
    domains: [
      {
        id: 'dc-ingestion',
        name: 'Ingestion and Modeling',
        shortName: 'Ingestion',
        weightPercent: 50,
        objectives: ['Data Streams', 'DLO / DMO mapping'],
        resources: [
          {
            id: 'res-dc-1',
            title: 'Trailhead Data Cloud Basics',
            url: 'https://trailhead.salesforce.com/',
            type: 'trailhead',
          },
        ],
      },
      {
        id: 'dc-identity',
        name: 'Identity Resolution',
        shortName: 'Identity',
        weightPercent: 50,
        objectives: ['Match rules & Reconciliation rules'],
        resources: [
          {
            id: 'res-dc-2',
            title: 'Trailhead Identity Resolution',
            url: 'https://trailhead.salesforce.com/',
            type: 'trailhead',
          },
        ],
      },
    ],
    questions: [
      {
        id: 'dc-q1',
        domainId: 'dc-ingestion',
        objective: 'DLO vs DMO',
        type: 'single',
        selectCount: 1,
        difficulty: 'foundational',
        promptEn: 'Which object receives raw ingested data from a Data Stream before mapping?',
        promptFr: 'Quel objet reçoit les données brutes ingérées depuis un Data Stream avant le mapping ?',
        options: [
          { id: 'a', textEn: 'Data Lake Object (DLO)', textFr: 'Data Lake Object (DLO)' },
          { id: 'b', textEn: 'Data Model Object (DMO)', textFr: 'Data Model Object (DMO)', whyWrongFr: 'Les DMO reçoivent les données après le mapping.' },
          { id: 'c', textEn: 'Calculated Insight', textFr: 'Calculated Insight', whyWrongFr: 'Sert aux agrégations métier.' },
        ],
        correctOptionIds: ['a'],
        explanationFr: 'Le Data Stream alimente d’abord un DLO (couche brute) qui est ensuite mappé vers des DMO harmonisés.',
        explanationEn: 'A Data Stream writes raw ingested data into a DLO before mapping into DMOs.',
        examReflexFr: 'Vous voyez « brut en sortie de Data Stream » → DLO.',
        resourceRefId: 'res-dc-1',
      },
      {
        id: 'dc-q2',
        domainId: 'dc-identity',
        objective: 'Match vs Reconciliation',
        type: 'multiple',
        selectCount: 2,
        difficulty: 'intermediate',
        promptEn: 'Which two rule types are combined in an Identity Resolution ruleset? (Choose 2.)',
        promptFr: 'Quels deux types de règles sont combinés dans un ruleset d’Identity Resolution ? (Choisissez 2.)',
        options: [
          { id: 'a', textEn: 'Match Rules', textFr: 'Match Rules (Règles de correspondance)' },
          { id: 'b', textEn: 'Reconciliation Rules', textFr: 'Reconciliation Rules (Règles de réconciliation)' },
          { id: 'c', textEn: 'Assignment Rules', textFr: 'Assignment Rules', whyWrongFr: 'Règles Lead/Case CRM.' },
          { id: 'd', textEn: 'Escalation Rules', textFr: 'Escalation Rules', whyWrongFr: 'Règles Case CRM.' },
        ],
        correctOptionIds: ['a', 'b'],
        explanationFr: 'Les Match Rules regroupent les doublons et les Reconciliation Rules sélectionnent la valeur gagnante par champ.',
        explanationEn: 'Match rules link duplicates and reconciliation rules pick winning attribute values.',
        examReflexFr: 'Vous voyez « ruleset Identity Resolution » → Match + Reconciliation.',
        resourceRefId: 'res-dc-2',
      },
    ],
  };

  triggerDownload(
    JSON.stringify(sample, null, 2),
    'modele-certification-salesforce.json',
    'application/json'
  );
}

export function downloadSampleCsvTemplate(): void {
  const header =
    'id,domainId,domainName,domainWeight,objective,type,selectCount,difficulty,promptEn,promptFr,optionA_En,optionA_Fr,optionB_En,optionB_Fr,optionC_En,optionC_Fr,optionD_En,optionD_Fr,correctOptions,explanationFr,explanationEn,examReflexFr,resourceTitle,resourceUrl';
  const row1 =
    '"q-1","dom-1","AIforce Fundamentals",50,"MCP Basics","single",1,"foundational","Which tool lists available Salesforce objects in MCP?","Quel outil liste les objets Salesforce disponibles dans MCP ?","Discover","Discover","Display","Display","Dispatch","Dispatch","","","a","Discover liste les objets et outils disponibles.","Discover lists available objects and tools.","Vous voyez lister ce qui existe -> Discover.","Salesforce MCP Server","https://trailhead.salesforce.com/content/learn/modules/salesforce-mcp-server"';
  const row2 =
    '"q-2","dom-2","Security",50,"Effective Access","multiple",2,"intermediate","Which two factors bound effective access? (Choose 2.)","Quels deux facteurs bornent l\'accès effectif ? (Choisissez 2.)","Agent Scope","Scope de l\'agent","User Access Ceiling","Access Ceiling utilisateur","Browser Theme","Thème navigateur","Channel Color","Couleur canal","a;b","L\'accès effectif est l\'intersection du Scope et de l\'Access Ceiling.","Effective access is Scope intersected with Access Ceiling.","Intersection Scope + Access Ceiling.","Agent Identity","https://trailhead.salesforce.com/content/learn/modules/agent-identity-quick-look"';

  triggerDownload(`${header}\n${row1}\n${row2}\n`, 'modele-questions-notebooklm.csv', 'text/csv;charset=utf-8');
}
