import {
  DashboardSummary,
  CaseDetail,
  GraphNetwork,
  InvestigationLead,
  SuspiciousPattern,
  EvidenceDetail,
  AuditLogEntry
} from '../types/api';

export const mockLeads: InvestigationLead[] = [
  {
    lead_id: "LEAD-2026-001",
    title: "Potential Bridge Individual Linking Disjoint Syndicates",
    lead_category: "POTENTIAL_BRIDGE_INDIVIDUAL",
    primary_entity_id: "P017",
    primary_entity_name: "Priya Sharma (Cipher)",
    associated_cases: ["FIR-1024", "FIR-1098"],
    severity: "CRITICAL",
    confidence: 0.91,
    why_it_matters: "P017 (Priya Sharma) exhibits the highest betweenness centrality score (0.4820) in the knowledge graph. She establishes the primary operational and financial bridge between the West Coast Port gold smuggling network (FIR-1024) and the Cyber City extortion & money laundering ring (FIR-1098).",
    evidence_chain: [
      {
        evidence_id: "EVD-CDR-020",
        title: "Telecom Call Detail Record",
        source_type: "CDR Telecom Log",
        snippet: "4 bilateral phone calls (640s, 310s, 480s) between PH-9876 (P017) and PH-3301 (Sameer Khan / FIR-1098).",
        case_id: "FIR-1024 / FIR-1098",
        confidence: 0.95
      },
      {
        evidence_id: "EVD-BANK-004",
        title: "RTGS Inter-Bank Wire Transfer",
        source_type: "Banking Transaction Log",
        snippet: "Rs 24,00,000 wired from ACC-9921 (Apex FinTech / P017) to ACC-2005 (Zenith Global / P024).",
        case_id: "FIR-1098",
        confidence: 0.98
      }
    ],
    recommended_action: "Issue tactical surveillance order on vehicle MH-02-EF-9921 and initiate bank account monitoring on ACC-5017.",
    status: "UNDER_REVIEW",
    created_at: "2026-05-22 10:30:00"
  },
  {
    lead_id: "LEAD-2026-002",
    title: "High-Volume Hawala Wire Conduit Discovered",
    lead_category: "HAWALA_WIRE_CONDUIT",
    primary_entity_id: "ACC-9921",
    primary_entity_name: "Apex FinTech Advisory LLP (ACC-9921)",
    associated_cases: ["FIR-1024", "FIR-1098"],
    severity: "HIGH",
    confidence: 0.88,
    why_it_matters: "ACC-9921 registered to Apex FinTech Advisory LLP routed multi-layered transfers totalizing Rs 1.84 Crores within 72 hours of container arrival at West Coast Port.",
    evidence_chain: [
      {
        evidence_id: "EVD-BANK-001",
        title: "Core Banking Ledger Extract",
        source_type: "Bank Statement",
        snippet: "Rapid layering transfers executed across ACC-1001, ACC-5001, and ACC-9921.",
        case_id: "FIR-1024",
        confidence: 0.92
      }
    ],
    recommended_action: "Request FIU-IND (Financial Intelligence Unit) suspicious transaction report freeze on ACC-9921.",
    status: "PENDING_REVIEW",
    created_at: "2026-05-23 14:15:00"
  },
  {
    lead_id: "LEAD-2026-003",
    title: "Co-Location Hotspot at Dockland Warehouse 4",
    lead_category: "CO_LOCATION_HOTSPOT",
    primary_entity_id: "LOC-004",
    primary_entity_name: "Warehouse 4 (Dockland Industrial Estate)",
    associated_cases: ["FIR-1024", "FIR-1055"],
    severity: "HIGH",
    confidence: 0.86,
    why_it_matters: "Physical surveillance logs confirm 5 key operatives (P001, P002, P003, P017, P040) co-located at Warehouse 4 within 3 hours of customs clearance.",
    evidence_chain: [
      {
        evidence_id: "EVD-SURV-001",
        title: "Field Officer Sightings Log",
        source_type: "Tactical Surveillance Report",
        snippet: "P001 supervising crate unloading while P017 arrived in Creta MH-02-EF-9921.",
        case_id: "FIR-1024",
        confidence: 0.89
      }
    ],
    recommended_action: "Obtain search warrant for Warehouse 4 Plot 18 under Customs Act Sec 105.",
    status: "UNDER_REVIEW",
    created_at: "2026-05-24 09:00:00"
  },
  {
    lead_id: "LEAD-2026-004",
    title: "Maritime Contraband Carrier Intercept",
    lead_category: "CARRIER_INTERCEPT",
    primary_entity_id: "VEH-001",
    primary_entity_name: "Mahindra Bolero (MH-04-CD-8819)",
    associated_cases: ["FIR-1024"],
    severity: "MEDIUM",
    confidence: 0.94,
    why_it_matters: "Interception of Bolero Pickup vehicle driven by Arjun Singh (P002) containing 48kg smuggled bullion.",
    evidence_chain: [
      {
        evidence_id: "EVD-SEIZURE-001",
        title: "Contraband Seizure Memo",
        source_type: "Police Seizure Panchnama",
        snippet: "48 gold bars bearing serial numbers seized from custom hidden floor compartment.",
        case_id: "FIR-1024",
        confidence: 0.99
      }
    ],
    recommended_action: "Complete forensic extraction of mobile phone PH-4410 recovered from P002.",
    status: "VERIFIED",
    created_at: "2026-05-15 16:45:00"
  }
];

export const mockPatterns: SuspiciousPattern[] = [
  {
    pattern_id: "PAT-CROSS-P017",
    pattern_type: "Cross-Case Overlap",
    severity: "HIGH",
    confidence: 0.91,
    entities: ["P017", "PH-9876", "LOC-004"],
    reason: "The same person 'Priya Sharma (Cipher)' (P017) appears as an active entity across multiple distinct cases: FIR-1024, FIR-1098.",
    evidence: "Telecom CDRs and banking RTGS wire logs link P017 to both gold smuggling and ransomware laundering.",
    time_period: "May 2026"
  },
  {
    pattern_id: "PAT-BRIDGE-P017",
    pattern_type: "Topological Bridge Individual",
    severity: "CRITICAL",
    confidence: 0.94,
    entities: ["P017"],
    reason: "P017 exhibits betweenness score 0.4820, acting as the sole connector between maritime smuggling and cyber extortion.",
    evidence: "Removing P017 disconnects community 0 (smuggling syndicate) from community 1 (cyber crime ring).",
    time_period: "May 2026"
  }
];

export const mockCases: CaseDetail[] = [
  {
    case_id: "FIR-1024",
    case_number: "CR-2026-MH-1024",
    title: "West Coast Maritime Gold Smuggling & Hawala Conduit",
    crime_type: "Contraband Smuggling & Customs Fraud",
    jurisdiction: "Mumbai Port Zone / Maharashtra",
    filing_date: "2026-05-14",
    status: "Under Investigation",
    lead_investigator: "Insp. Vikramaditya Salunkhe",
    summary: "Intercept of 48kg smuggled bullion arriving via container terminal concealed in industrial machinery consignment.",
    entities_count: 28,
    relationships_count: 42,
    leads_count: 3,
    patterns_count: 4,
    fir_reports: [
      {
        report_id: "REP-FIR-1024-01",
        full_narrative_text: "On 14-May-2026, Mumbai Port Zone received intelligence regarding container MEDU-881902 containing concealed bullion. Seizure of 48kg gold bars executed from carrier vehicle MH-04-CD-8819 driven by Arjun Singh (P002). Intelligence indicates handler Ravi Kumar (P001) coordinated clearance through port inspector Suresh Nair (P005).",
        recording_officer: "Insp. V. Salunkhe",
        filing_station: "Mumbai Port Special Crime Branch"
      }
    ],
    timeline_events: [
      { event_id: "EVT-01", event_title: "Container MEDU-881902 Docked at Port", timestamp: "2026-05-14 02:15:00", description: "Vessel arrival logged at JNPT Terminal B." },
      { event_id: "EVT-02", event_title: "Seizure of 48kg Gold Bullion", timestamp: "2026-05-14 04:30:00", description: "Bolero carrier intercepted at State Highway checkpoint." }
    ],
    surveillance_sightings: [
      { surveillance_id: "SURV-001", officer_notes: "P001 observed supervising crate unloading at Warehouse 4.", timestamp: "2026-05-12 20:30:00" },
      { surveillance_id: "SURV-002", officer_notes: "P017 arrived in Creta MH-02-EF-9921, handed sealed briefcase to P001.", timestamp: "2026-05-13 22:15:00" }
    ]
  },
  {
    case_id: "FIR-1098",
    case_number: "CR-2026-DL-1098",
    title: "Cyber City Corporate Extortion & Crypto Laundering Ring",
    crime_type: "Cyber Extortion & Money Laundering",
    jurisdiction: "Cyber Crime Special Cell / Delhi-NCR",
    filing_date: "2026-05-22",
    status: "Under Investigation",
    lead_investigator: "ACP Neha Rathore",
    summary: "Multi-crore ransomware extortion demanding payment laundered through shell corporate entities and layered wire transfers.",
    entities_count: 19,
    relationships_count: 26,
    leads_count: 2,
    patterns_count: 3,
    fir_reports: [],
    timeline_events: [],
    surveillance_sightings: []
  },
  {
    case_id: "FIR-1055",
    case_number: "CR-2026-MH-1055",
    title: "Illicit Armored Transport & Hawala Cash Transit",
    crime_type: "Illegal Financial Courier",
    jurisdiction: "Pune Crime Branch",
    filing_date: "2026-04-10",
    status: "Active",
    lead_investigator: "Insp. R. Kulkarni",
    summary: "Interception of cash courier transit vehicles along State Highway corridors.",
    entities_count: 14,
    relationships_count: 18,
    leads_count: 1,
    patterns_count: 2,
    fir_reports: [],
    timeline_events: [],
    surveillance_sightings: []
  },
  {
    case_id: "FIR-1102",
    case_number: "CR-2026-KA-1102",
    title: "Coastal Dhow Narcotics Anchorage Network",
    crime_type: "Narcotics Trafficking",
    jurisdiction: "Coastal Security Group / Mangalore",
    filing_date: "2026-06-01",
    status: "Active",
    lead_investigator: "DSP B. Shetty",
    summary: "Unregistered maritime dhow intercepts exchanging satellite-coordinated cargo packages.",
    entities_count: 16,
    relationships_count: 21,
    leads_count: 1,
    patterns_count: 2,
    fir_reports: [],
    timeline_events: [],
    surveillance_sightings: []
  }
];

// Add filler cases to make 24 total cases
for (let i = 5; i <= 24; i++) {
  const cid = `FIR-10${30 + i}`;
  mockCases.push({
    case_id: cid,
    case_number: `CR-2026-IND-${cid}`,
    title: `Regional Organized Crime Syndicate Case #${i}`,
    crime_type: i % 2 === 0 ? "Contraband Trafficking" : "Financial Fraud & Laundering",
    jurisdiction: "Special Intelligence Cell",
    filing_date: `2026-0${(i % 5) + 1}-15`,
    status: "Under Review",
    lead_investigator: `Insp. Officer_${i}`,
    summary: `Organized criminal intelligence record registered under dossier ${cid}.`,
    entities_count: 8 + (i % 6),
    relationships_count: 12 + (i % 8),
    leads_count: 1,
    patterns_count: 1,
    fir_reports: [],
    timeline_events: [],
    surveillance_sightings: []
  });
}

export const mockDashboardSummary: DashboardSummary = {
  total_cases: 24,
  total_persons_analyzed: 54,
  active_networks_count: 3,
  detected_patterns_count: 65,
  investigation_leads_count: 4,
  cross_case_connections_count: 8,
  top_leads: mockLeads,
  recent_patterns: mockPatterns,
  high_connectivity_nodes: [
    { id: "P017", label: "Priya Sharma (Cipher)", type: "Person", degree: 14, betweenness: 0.4820, community: 0, is_bridge: true, cases: ["FIR-1024", "FIR-1098"] },
    { id: "P001", label: "Ravi Kumar (Handler)", type: "Person", degree: 11, betweenness: 0.3102, community: 0, is_bridge: false, cases: ["FIR-1024"] },
    { id: "P023", label: "Sameer Khan (Ghost)", type: "Person", degree: 9, betweenness: 0.2810, community: 1, is_bridge: false, cases: ["FIR-1098"] },
    { id: "PH-9876", label: "Phone +91-98765-43210", type: "Phone", degree: 8, betweenness: 0.2410, community: 0, is_bridge: true, cases: ["FIR-1024", "FIR-1098"] }
  ],
  lakehouse_status: { status: "ONLINE", bronze_records: 13, silver_records: 9, gold_records: 4 }
};

export const mockNetwork: GraphNetwork = {
  nodes: [
    { id: "P017", label: "Priya Sharma (Cipher)", type: "Person", category: "Critical Risk", degree: 14, betweenness: 0.4820, community: 0, is_bridge: true, cases: ["FIR-1024", "FIR-1098"] },
    { id: "P001", label: "Ravi Kumar (The Handler)", type: "Person", category: "High Risk", degree: 11, betweenness: 0.3102, community: 0, is_bridge: false, cases: ["FIR-1024"] },
    { id: "P002", label: "Arjun Singh (Driver)", type: "Person", category: "Medium Risk", degree: 6, betweenness: 0.1200, community: 0, is_bridge: false, cases: ["FIR-1024"] },
    { id: "P023", label: "Sameer Khan (Ghost)", type: "Person", category: "High Risk", degree: 9, betweenness: 0.2810, community: 1, is_bridge: false, cases: ["FIR-1098"] },
    { id: "P024", label: "John Mathew (Director)", type: "Person", category: "High Risk", degree: 7, betweenness: 0.1900, community: 1, is_bridge: false, cases: ["FIR-1098"] },
    { id: "PH-9876", label: "Phone +91-98765-43210", type: "Phone", category: "Standard", degree: 8, betweenness: 0.2410, community: 0, is_bridge: true, cases: ["FIR-1024", "FIR-1098"] },
    { id: "PH-3301", label: "Phone +91-99330-14920", type: "Phone", category: "Standard", degree: 5, betweenness: 0.1100, community: 1, is_bridge: false, cases: ["FIR-1098"] },
    { id: "VEH-001", label: "Bolero (MH-04-CD-8819)", type: "Vehicle", category: "Standard", degree: 4, betweenness: 0.0800, community: 0, is_bridge: false, cases: ["FIR-1024"] },
    { id: "VEH-002", label: "Creta (MH-02-EF-9921)", type: "Vehicle", category: "Standard", degree: 4, betweenness: 0.0900, community: 0, is_bridge: false, cases: ["FIR-1024", "FIR-1098"] },
    { id: "LOC-004", label: "Warehouse 4 (Dockland)", type: "Location", category: "Critical", degree: 8, betweenness: 0.2200, community: 0, is_bridge: false, cases: ["FIR-1024"] },
    { id: "ACC-9921", label: "Axis Bank ACC-9921", type: "BankAccount", category: "Suspect", degree: 6, betweenness: 0.1800, community: 0, is_bridge: true, cases: ["FIR-1024", "FIR-1098"] },
    { id: "ACC-2005", label: "ICICI Bank ACC-2005", type: "BankAccount", category: "Suspect", degree: 5, betweenness: 0.1400, community: 1, is_bridge: false, cases: ["FIR-1098"] }
  ],
  edges: [
    { id: "E-1", source: "P001", target: "PH-9811", type: "USED", label: "Used Device", weight: 1.0, confidence: 0.98, case_id: "FIR-1024" },
    { id: "E-2", source: "P017", target: "PH-9876", type: "USED", label: "Used Device", weight: 1.0, confidence: 0.98, case_id: "FIR-1024 / FIR-1098" },
    { id: "E-3", source: "P023", target: "PH-3301", type: "USED", label: "Used Device", weight: 1.0, confidence: 0.98, case_id: "FIR-1098" },
    { id: "E-4", source: "PH-9876", target: "PH-3301", type: "CONTACTED", label: "CDR Call (640s)", weight: 1.5, confidence: 0.95, case_id: "FIR-1024 / FIR-1098" },
    { id: "E-5", source: "P017", target: "ACC-9921", type: "CONTROLS", label: "Beneficial Owner", weight: 1.0, confidence: 0.96, case_id: "FIR-1024 / FIR-1098" },
    { id: "E-6", source: "ACC-9921", target: "ACC-2005", type: "TRANSFERRED_TO", label: "RTGS Rs 24L", weight: 2.0, confidence: 0.98, case_id: "FIR-1098" },
    { id: "E-7", source: "P024", target: "ACC-2005", type: "CONTROLS", label: "Signing Authority", weight: 1.0, confidence: 0.97, case_id: "FIR-1098" },
    { id: "E-8", source: "P017", target: "VEH-002", type: "OWNED", label: "Registered Vehicle", weight: 1.0, confidence: 0.99, case_id: "FIR-1024" },
    { id: "E-9", source: "VEH-002", target: "LOC-004", type: "VISITED", label: "Surveillance Sighting", weight: 1.2, confidence: 0.89, case_id: "FIR-1024" },
    { id: "E-10", source: "P001", target: "LOC-004", type: "VISITED", label: "Supervised Unloading", weight: 1.2, confidence: 0.91, case_id: "FIR-1024" }
  ],
  stats: { node_count: 12, edge_count: 10, bridge_nodes_count: 3, communities_count: 2 }
};
