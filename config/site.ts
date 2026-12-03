export type LinkItem = {
  label: string;
  href: string;
};

export type NavItem = LinkItem;

export type HeroCta = {
  label: string;
  href: string;
  variant: "primary" | "secondary";
};

export type HeroMetric = {
  value: string;
  label: string;
};

export type ServiceIcon = "code" | "ai" | "consulting" | "compiler";

export type Service = {
  id: string;
  title: string;
  description: string;
  icon: ServiceIcon;
};

export type WorkItem = {
  name: string;
  /** Client, funder or product category. */
  context: string;
  status: string;
  description: string;
  /** Public URL. Items without one show no link. */
  href?: string;
  ctaLabel?: string;
};

export type WorkGroup = {
  title: string;
  items: WorkItem[];
};

export type TeamMember = {
  name: string;
  role: string;
  initials: string;
  summary: string;
};

export type ContactField = {
  label: string;
  name: string;
  type?: "text" | "email" | "textarea" | "select";
  placeholder?: string;
  required?: boolean;
  autoComplete?: string;
  maxLength?: number;
};

export type CompanyDetail = {
  label: string;
  value: string;
};

export type LegalSection = {
  title: string;
  paragraphs: string[];
};

const company = {
  name: "ABS - Alternative Bold Solutions UG (haftungsbeschränkt)",
  street: "Christophorusweg 4",
  postalCodeCity: "37075 Göttingen",
  email: "contact@absolution-gmbh.com",
  managingDirector: "Abdallah Mohammed Abdallah Abdelnaby",
  registerCourt: "Amtsgericht Göttingen",
  registerNumber: "HRB 208086",
  vatId: "DE460537781",
} as const;

export const siteConfig = {
  url: "https://absolution-gmbh.com",
  company,
  metadata: {
    title: "ABS | AI, OCR and compiler engineering from Göttingen",
    description:
      "ABS is a Göttingen software company building document AI and OCR pipelines, LLM assistants, and compiler and smart-contract tooling for research institutions and companies.",
  },
  brand: {
    shortName: "ABS",
    strapline: "Alternative Bold Solutions",
    fullName: company.name,
  },
  a11y: {
    skipToContentLabel: "Skip to content",
    primaryNavigationLabel: "Primary navigation",
    legalNavigationLabel: "Legal navigation",
  },
  navigation: [
    { label: "Work", href: "#work" },
    { label: "Services", href: "#services" },
    { label: "Team", href: "#team" },
    { label: "Contact", href: "#contact" },
  ] satisfies NavItem[],
  hero: {
    eyebrow: "Software and AI engineering · Göttingen, Germany",
    headline: "Reliable AI and compiler engineering for research and industry.",
    subheadline:
      "ABS builds document AI and OCR pipelines, LLM assistants, and compiler and smart-contract tooling for universities, research infrastructures and technology companies. We publish what we can as open source.",
    ctas: [
      { label: "Discuss a project", href: "#contact", variant: "primary" },
      { label: "See our work", href: "#work", variant: "secondary" },
    ] satisfies HeroCta[],
    metrics: [
      {
        value: "USD 120k",
        label: "Stellar Community Fund build award for SORDEC, our Soroban decompiler. All milestones delivered.",
      },
      {
        value: "Delivered",
        label: "AI manuscript editor for the University of Göttingen, Institut für Digital Humanities.",
      },
      {
        value: "Live",
        label: "AI Research Journal: our autonomous research pipeline publishes open-access papers.",
      },
    ] satisfies HeroMetric[],
  },
  work: {
    eyebrow: "Work",
    title: "Delivered, funded and live.",
    description:
      "ABS was registered in Göttingen in January 2026. This is what we have delivered since then, and what we build ourselves.",
    groups: [
      {
        title: "Client and funded work",
        items: [
          {
            name: "eManuskript editor",
            context: "University of Göttingen · Institut für Digital Humanities",
            status: "Delivered",
            description:
              "Multi-model AI page segmentation for historical manuscripts, with exports to PAGE-XML, TEI, IIIF and COCO. Delivered January to March 2026.",
          },
          {
            name: "SORDEC",
            context: "Stellar Community Fund #41 · Build Award",
            status: "Delivered",
            description:
              "A decompiler that turns deployed Soroban WebAssembly contracts back into readable code, so auditors can review contracts whose source is not published. USD 120k award, all milestones delivered in 2026.",
            href: "https://github.com/Imran-S-heikh/sordec",
            ctaLabel: "View on GitHub",
          },
          {
            name: "Hyperledger Solang",
            context: "Stellar Community Fund · Public Goods",
            status: "Open source",
            description:
              "Solang compiles Solidity smart contracts to WebAssembly. We maintain its Soroban target, so Solidity developers can deploy on Stellar.",
            href: "https://github.com/hyperledger-solang/solang",
            ctaLabel: "View on GitHub",
          },
        ],
      },
      {
        title: "Our own products",
        items: [
          {
            name: "ABS AI Research Journal",
            context: "Autonomous AI research",
            status: "Live",
            description:
              "An autonomous AI scientist that preregisters and runs GPU experiments, reproduces its own results and publishes them as open-access papers. Every paper ships with its code, container, seeds and logs. All content is AI-generated.",
            href: "https://journal.absolution-gmbh.com/",
            ctaLabel: "Visit the Journal",
          },
          {
            name: "ArchAI",
            context: "Manuscript OCR and document chat",
            status: "Live demo",
            description:
              "A workspace for reading medieval manuscripts. It finds the text lines on a page, transcribes them and shows how far the result can be trusted. You can then ask questions, and the answers come from the page's own text.",
            href: "https://archai.absolution-gmbh.com/",
            ctaLabel: "Open the workspace",
          },
        ],
      },
    ] satisfies WorkGroup[],
  },
  services: {
    eyebrow: "Services",
    title: "What we build.",
    description:
      "We do our best work where the problem is technically hard and the result has to keep working after handover.",
    items: [
      {
        id: "service-ai-ocr",
        title: "Document AI and OCR",
        description:
          "OCR and handwritten text recognition, layout analysis and post-OCR correction for historical and business documents, with exports to PAGE-XML, TEI and IIIF.",
        icon: "ai",
      },
      {
        id: "service-llm",
        title: "LLM and RAG assistants",
        description:
          "Assistants that answer from your own documents and cite their sources, on your infrastructure or a provider you choose.",
        icon: "consulting",
      },
      {
        id: "service-compiler",
        title: "Compilers and smart-contract tooling",
        description:
          "Compilers, decompilers and analysis tools, including our work on Hyperledger Solang and the Stellar/Soroban ecosystem.",
        icon: "compiler",
      },
      {
        id: "service-software",
        title: "Research software and GPU workloads",
        description:
          "Web platforms, APIs and ML pipelines, including containerised, reproducible jobs on Slurm GPU clusters.",
        icon: "code",
      },
    ] satisfies Service[],
  },
  team: {
    eyebrow: "Team",
    title: "The people doing the work.",
    description:
      "Engineers from university research software and open-source compiler projects. Before ABS, we worked on OCR workflows on HPC (OPERANDI, DFG-funded), RAG assistants for libraries and the Hyperledger Solang compiler.",
    members: [
      {
        name: "Abdallah Abdelnaby",
        role: "Software Engineer · PhD Candidate in Computer Science",
        initials: "AA",
        summary:
          "Builds LLM assistants, OCR pipelines and HPC workflows for research libraries. His PhD at the University of Göttingen is on reliable and efficient LLM assistants for scholarly libraries.",
      },
      {
        name: "Mohamed Basuony",
        role: "Software Engineer · PhD Candidate in Digital Humanities",
        initials: "MB",
        summary:
          "Builds PyTorch pipelines for manuscript image analysis and layout segmentation. Co-author of the eManuSkript palaeography tools presented at DHd 2026. Previously at NYU Abu Dhabi and IBM Consulting.",
      },
      {
        name: "Salaheldin Soliman",
        role: "Software Engineer · Infrastructure and Security",
        initials: "SS",
        summary:
          "Spent about three and a half years on the Hyperledger Solang compiler, leading the work on its Soroban target. Previously IOTA Foundation R&D and the Web3 Foundation's Solang Playground.",
      },
      {
        name: "Omar ElSayed",
        role: "Software Engineer · Blockchain and Smart Contracts",
        initials: "OE",
        summary:
          "Designs, tests and audits smart contracts in Solidity, Rust and Vyper. Blockchain researcher at KAUST, previously at Nethermind.",
      },
      {
        name: "Ahmed Abdallah",
        role: "Software Engineer · Systems and Compilers",
        initials: "AA",
        summary:
          "Works on the Hyperledger Solang compiler and its RISC-V support. Builds low-level systems in Go and C, including a key-value store and a container runtime.",
      },
      {
        name: "Islam Imad",
        role: "Software Engineer · Compilers",
        initials: "II",
        summary:
          "Works on the Hyperledger Solang compiler. Three-time ACPC finalist and Candidate Master on Codeforces.",
      },
    ] satisfies TeamMember[],
  },
  contact: {
    eyebrow: "Contact",
    title: "Tell us about your project.",
    description:
      "Send a short description of the problem. An engineer replies personally, with questions or a suggested next step.",
    addressLabel: "Registered office",
    address: [company.street, company.postalCodeCity, "Germany"],
    email: company.email,
    companyDetails: [
      { label: "Company", value: company.name },
      { label: "Commercial register", value: `${company.registerCourt}, ${company.registerNumber}` },
      { label: "VAT ID", value: company.vatId },
    ] satisfies CompanyDetail[],
    form: {
      honeypotName: "website",
      projectTypeOptions: [
        "Document AI / OCR",
        "LLM / RAG Assistant",
        "Compilers / Smart-Contract Tooling",
        "Research Software / GPU Workloads",
        "Other",
      ],
      fields: [
        {
          label: "Name",
          name: "name",
          type: "text",
          required: true,
          placeholder: "Your full name",
          autoComplete: "name",
          maxLength: 200,
        },
        {
          label: "Organization",
          name: "organization",
          type: "text",
          required: true,
          placeholder: "Company or institution",
          autoComplete: "organization",
          maxLength: 200,
        },
        {
          label: "Email",
          name: "email",
          type: "email",
          required: true,
          placeholder: "name@company.com",
          autoComplete: "email",
          maxLength: 320,
        },
        {
          label: "Project Type",
          name: "projectType",
          type: "select",
          required: true,
        },
        {
          label: "Message",
          name: "message",
          type: "textarea",
          required: true,
          placeholder: "What problem are you solving, what is in place today, and what is your timeline?",
          maxLength: 5000,
        },
      ] satisfies ContactField[],
      selectPlaceholder: "Select project type",
      submitLabel: "Send inquiry",
      submittingLabel: "Sending…",
      successLabel: "Thank you, your inquiry has been sent. We will reply personally soon.",
      errorLabel: "Your inquiry couldn't be sent just now. Please try again, or email us directly.",
      privacyNote: "We use your details only to answer your inquiry. See our",
      privacyLinkLabel: "privacy policy",
    },
    autoReply: {
      fromName: "ABS - Alternative Bold Solutions",
      subject: "We've received your inquiry - ABS",
      // {name} is replaced with the sender's name.
      greeting: "Hello {name},",
      paragraphs: [
        "Thank you for contacting ABS - Alternative Bold Solutions. Your inquiry has reached us.",
        "We read every message personally and will reply with questions or a suggested next step.",
        "If anything urgent comes up in the meantime, simply reply to this email.",
      ],
      signature: "The ABS team",
    },
  },
  legal: {
    pageTitle: "Impressum",
    companyName: company.name,
    address: {
      street: company.street,
      postalCodeCity: company.postalCodeCity,
      country: "Germany",
    },
  },
  privacy: {
    pageTitle: "Privacy Policy",
    lastUpdated: { en: "3 December 2026", de: "3. Dezember 2026" },
    en: {
      intro:
        "This policy explains which personal data ABS processes when you visit absolution-gmbh.com or contact us, why, and what rights you have. We do not use analytics, advertising or tracking cookies.",
      sections: [
        {
          title: "1. Controller",
          paragraphs: [
            `${company.name}, ${company.street}, ${company.postalCodeCity}, Germany. Represented by the managing director ${company.managingDirector}. E-mail: ${company.email}.`,
            "We have not appointed a data protection officer, as we are not legally required to. Please send any data protection request to the e-mail address above.",
          ],
        },
        {
          title: "2. Hosting and delivery (Cloudflare)",
          paragraphs: [
            "This website runs on Cloudflare Workers, operated by Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, USA. When you open a page, Cloudflare processes technical data such as your IP address, the page requested, date and time, browser type and referrer, in order to deliver the site and protect it against attacks.",
            "Legal basis: Art. 6(1)(f) GDPR. Our legitimate interest is a secure, fast and reliable website. We have a data processing agreement with Cloudflare. Cloudflare is certified under the EU-U.S. Data Privacy Framework, which the European Commission has recognised as adequate (Art. 45 GDPR); standard contractual clauses apply in addition.",
            "Cloudflare may set strictly necessary security cookies to tell people from bots. These need no consent (§ 25(2) TDDDG).",
          ],
        },
        {
          title: "3. Fonts",
          paragraphs: [
            "Fonts are served from our own server. Your browser does not connect to Google or any other font provider.",
          ],
        },
        {
          title: "4. Contact form and e-mail",
          paragraphs: [
            "When you use the contact form, we process your name, organisation, e-mail address, project type and message. When you e-mail us, we process your e-mail address and the content of your message. We use this data only to answer your inquiry and, where it leads to one, to prepare and carry out a contract.",
            "Form submissions are sent by e-mail to our mailbox, and you receive an automatic confirmation. Our e-mail is hosted by Google (Google Workspace), operated in the EU by Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Ireland, under a data processing agreement. Data may also be processed by Google LLC in the USA, which is certified under the EU-U.S. Data Privacy Framework.",
            "Legal basis: Art. 6(1)(b) GDPR for inquiries about a contract, otherwise Art. 6(1)(f) GDPR (our interest in answering messages).",
            "We delete inquiries once they are fully dealt with, unless statutory retention obligations apply, for example for business correspondence (§ 257 HGB, § 147 AO).",
          ],
        },
        {
          title: "5. Links to other websites",
          paragraphs: [
            "We link to other sites such as our AI Research Journal, GitHub and LinkedIn. They are only contacted when you follow a link. Their own privacy policies apply there.",
          ],
        },
        {
          title: "6. Your rights",
          paragraphs: [
            "You have the right to access (Art. 15 GDPR), rectification (Art. 16), erasure (Art. 17), restriction of processing (Art. 18), data portability (Art. 20) and to withdraw consent at any time with effect for the future (Art. 7(3)).",
            "Where we rely on Art. 6(1)(f) GDPR, you may object to the processing on grounds relating to your particular situation (Art. 21 GDPR).",
            "You may also lodge a complaint with a supervisory authority. Ours is: Die Landesbeauftragte für den Datenschutz Niedersachsen, Prinzenstraße 5, 30159 Hannover, Germany.",
          ],
        },
        {
          title: "7. Other information",
          paragraphs: [
            "You are not obliged to provide personal data, but without it we cannot answer your inquiry. We do not use automated decision-making or profiling.",
            "We update this policy when our website or the law changes. The current version is always on this page.",
          ],
        },
      ] satisfies LegalSection[],
    },
    de: {
      intro:
        "Diese Erklärung beschreibt, welche personenbezogenen Daten ABS verarbeitet, wenn Sie absolution-gmbh.com besuchen oder uns kontaktieren, zu welchem Zweck, und welche Rechte Sie haben. Wir setzen keine Analyse-, Werbe- oder Tracking-Cookies ein.",
      sections: [
        {
          title: "1. Verantwortlicher",
          paragraphs: [
            `${company.name}, ${company.street}, ${company.postalCodeCity}, Deutschland. Vertreten durch den Geschäftsführer ${company.managingDirector}. E-Mail: ${company.email}.`,
            "Ein Datenschutzbeauftragter ist gesetzlich nicht vorgeschrieben und wurde nicht benannt. Bitte richten Sie Anfragen zum Datenschutz an die oben genannte E-Mail-Adresse.",
          ],
        },
        {
          title: "2. Hosting und Auslieferung (Cloudflare)",
          paragraphs: [
            "Diese Website läuft auf Cloudflare Workers der Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, USA. Beim Aufruf einer Seite verarbeitet Cloudflare technische Daten wie Ihre IP-Adresse, die aufgerufene Seite, Datum und Uhrzeit, Browsertyp und Referrer, um die Website auszuliefern und vor Angriffen zu schützen.",
            "Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes Interesse ist ein sicherer, schneller und zuverlässiger Betrieb der Website. Mit Cloudflare besteht ein Vertrag zur Auftragsverarbeitung. Cloudflare ist nach dem EU-U.S. Data Privacy Framework zertifiziert, für das ein Angemessenheitsbeschluss der EU-Kommission vorliegt (Art. 45 DSGVO); ergänzend gelten Standardvertragsklauseln.",
            "Cloudflare kann technisch notwendige Sicherheits-Cookies setzen, um Menschen von Bots zu unterscheiden. Dafür ist keine Einwilligung erforderlich (§ 25 Abs. 2 TDDDG).",
          ],
        },
        {
          title: "3. Schriftarten",
          paragraphs: [
            "Die Schriftarten werden von unserem eigenen Server ausgeliefert. Ihr Browser baut keine Verbindung zu Google oder anderen Schriftanbietern auf.",
          ],
        },
        {
          title: "4. Kontaktformular und E-Mail",
          paragraphs: [
            "Wenn Sie das Kontaktformular nutzen, verarbeiten wir Name, Organisation, E-Mail-Adresse, Projektart und Nachricht. Wenn Sie uns eine E-Mail schreiben, verarbeiten wir Ihre E-Mail-Adresse und den Inhalt der Nachricht. Wir nutzen diese Daten nur, um Ihre Anfrage zu beantworten und gegebenenfalls einen Vertrag vorzubereiten und durchzuführen.",
            "Formularanfragen werden per E-Mail an unser Postfach gesendet; Sie erhalten eine automatische Eingangsbestätigung. Unser E-Mail-Dienst ist Google Workspace, in der EU betrieben von Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland, auf Grundlage eines Vertrags zur Auftragsverarbeitung. Eine Verarbeitung durch Google LLC in den USA ist möglich; Google LLC ist nach dem EU-U.S. Data Privacy Framework zertifiziert.",
            "Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO bei Anfragen mit Bezug zu einem Vertrag, im Übrigen Art. 6 Abs. 1 lit. f DSGVO (unser Interesse an der Beantwortung von Anfragen).",
            "Wir löschen Anfragen, sobald sie abschließend bearbeitet sind, sofern keine gesetzlichen Aufbewahrungspflichten bestehen, etwa für Geschäftsbriefe (§ 257 HGB, § 147 AO).",
          ],
        },
        {
          title: "5. Links zu anderen Websites",
          paragraphs: [
            "Wir verlinken auf andere Websites, etwa unser AI Research Journal, GitHub und LinkedIn. Diese werden erst kontaktiert, wenn Sie einem Link folgen. Dort gelten deren Datenschutzerklärungen.",
          ],
        },
        {
          title: "6. Ihre Rechte",
          paragraphs: [
            "Sie haben das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung der Verarbeitung (Art. 18), Datenübertragbarkeit (Art. 20) sowie auf jederzeitigen Widerruf einer Einwilligung mit Wirkung für die Zukunft (Art. 7 Abs. 3).",
            "Soweit wir uns auf Art. 6 Abs. 1 lit. f DSGVO stützen, können Sie der Verarbeitung aus Gründen, die sich aus Ihrer besonderen Situation ergeben, widersprechen (Art. 21 DSGVO).",
            "Sie können sich außerdem bei einer Aufsichtsbehörde beschweren. Für uns zuständig ist: Die Landesbeauftragte für den Datenschutz Niedersachsen, Prinzenstraße 5, 30159 Hannover.",
          ],
        },
        {
          title: "7. Sonstiges",
          paragraphs: [
            "Sie sind nicht verpflichtet, uns personenbezogene Daten bereitzustellen; ohne sie können wir Ihre Anfrage jedoch nicht beantworten. Eine automatisierte Entscheidungsfindung einschließlich Profiling findet nicht statt.",
            "Wir passen diese Erklärung an, wenn sich unsere Website oder die Rechtslage ändert. Die aktuelle Fassung finden Sie stets auf dieser Seite.",
          ],
        },
      ] satisfies LegalSection[],
    },
  },
  footer: {
    description: "Document AI and OCR, LLM assistants, and compiler and smart-contract tooling, from Göttingen.",
    quickLinks: [
      { label: "Work", href: "#work" },
      { label: "Services", href: "#services" },
      { label: "Team", href: "#team" },
      { label: "Contact", href: "#contact" },
    ] satisfies LinkItem[],
    legalLinks: [
      { label: "Impressum", href: "/impressum" },
      { label: "Privacy Policy / Datenschutz", href: "/privacy" },
    ] satisfies LinkItem[],
    rightsLabel: "All rights reserved.",
  },
} as const;

export type SiteConfig = typeof siteConfig;
