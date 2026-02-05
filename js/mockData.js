const MockData = {
    user: {
        name: "Sophie Martin",
        email: "demo@transflow.local",
        role: "Responsable Facturation",
        company: "Logix Transports SA"
    },

    carriers: [
        { id: 1, name: "NordCom Distribution" },
        { id: 2, name: "Alpina Retail" },
        { id: 3, name: "HexaIndustrie" },
        { id: 4, name: "MediLog Santé" },
        { id: 5, name: "AzurMarket" },
        { id: 6, name: "Transports Durand" }
    ],

    stats: {
        preInvoices: 12,
        disputes: 4,
        selfBillingAudits: 3,
        gapsAmount: "2 450,00 €"
    },

    recentActivity: [
        { icon: "file-invoice", text: "Pré-facture #PF-2024-892 créée", time: "à l'instant", user: "Système" },
        { icon: "check-circle", text: "Audit #AUD-2026-0042 validé", time: "il y a 2h", user: "Sophie Martin" },
        { icon: "exclamation-circle", text: "Litige déclaré sur le dossier BL-77821", time: "il y a 4h", user: "Service Client" },
        { icon: "truck", text: "Livraison ABC-123 confirmée (POD reçu)", time: "il y a 6h", user: "Driver App" }
    ],

    selfBills: [
        { id: "SB-2402-001", carrier: "NordCom Distribution", period: "Janvier 2026", amount: "24 500,00 €", status: "Validé", date: "2026-02-01" },
        { id: "SB-2402-002", carrier: "Alpina Retail", period: "Janvier 2026", amount: "12 850,00 €", status: "En vérification", date: "2026-02-02" },
        { id: "SB-2402-003", carrier: "HexaIndustrie", period: "Janvier 2026", amount: "8 200,50 €", status: "Contesté", date: "2026-02-03" },
        { id: "SB-2402-004", carrier: "MediLog Santé", period: "Décembre 2025", amount: "15 300,00 €", status: "Validé", date: "2026-01-15" },
        { id: "SB-2402-005", carrier: "AzurMarket", period: "Décembre 2025", amount: "4 120,00 €", status: "Reçu", date: "2026-02-04" },
    ],

    auditDiscrepancies: [
        { ref: "TR-88291", line: "Ligne Lyon-Paris", expected: "450,00 €", billed: "520,00 €", gap: "+70,00 €", reason: "Surcharge non contractuelle", status: "À valider" },
        { ref: "TR-88304", line: "Ramasse plateforme", expected: "120,00 €", billed: "120,00 €", gap: "0,00 €", reason: "OK", status: "Validé" },
        { ref: "TR-88312", line: "Index. Gasoil", expected: "45,00 €", billed: "58,00 €", gap: "+13,00 €", reason: "Indexation carburant incohérente", status: "À valider" },
        { ref: "TR-88401", line: "Ligne Lille-Marseille", expected: "850,00 €", billed: "850,00 €", gap: "0,00 €", reason: "OK", status: "Validé" },
        { ref: "TR-88405", line: "Attente chauffeur", expected: "0,00 €", billed: "45,00 €", gap: "+45,00 €", reason: "Attente non facturable", status: "Contesté" },
        { ref: "TR-88422", line: "Livraison express", expected: "200,00 €", billed: "250,00 €", gap: "+50,00 €", reason: "Tarif ligne non conforme", status: "À valider" },
        { ref: "TR-88501", line: "Supplément Hayon", expected: "25,00 €", billed: "25,00 €", gap: "0,00 €", reason: "OK", status: "Validé" }
    ],

    auditHistory: [
        { id: "AUD-2026-0042", carrier: "NordCom Distribution", period: "Déc. 2025", uploaded: "05/01/2026", gaps: 3, totalGap: "145 €", status: "Terminé" },
        { id: "AUD-2026-0038", carrier: "Alpina Retail", period: "Nov. 2025", uploaded: "12/12/2025", gaps: 12, totalGap: "890 €", status: "Accepté" },
        { id: "AUD-2026-0012", carrier: "MediLog Santé", period: "Nov. 2025", uploaded: "02/12/2025", gaps: 0, totalGap: "0 €", status: "Terminé" }
    ],

    // --- New Data for Expansion ---
    transportOrders: [
        { id: "OT-2026-8901", date: "05/02/2026", dep: "69 - Lyon", dest: "75 - Paris", carrier: "NordCom", status: "En transit", type: "Complet" },
        { id: "OT-2026-8902", date: "05/02/2026", dep: "59 - Lille", dest: "13 - Marseille", carrier: "Alpina Retail", status: "Chargé", type: "Lot partiel" },
        { id: "OT-2026-8903", date: "04/02/2026", dep: "44 - Nantes", dest: "33 - Bordeaux", carrier: "Transports Durand", status: "Livré", type: "Express" },
        { id: "OT-2026-8904", date: "04/02/2026", dep: "67 - Strasbourg", dest: "69 - Lyon", carrier: "HexaIndustrie", status: "Retard", type: "Complet" },
        { id: "OT-2026-8905", date: "06/02/2026", dep: "31 - Toulouse", dest: "34 - Montpellier", carrier: "—", status: "À affréter", type: "Messagerie" },
        { id: "OT-2026-8906", date: "06/02/2026", dep: "75 - Paris", dest: "92 - Nanterre", carrier: "CityLog", status: "Planifié", type: "Dédié" },
        { id: "OT-2026-8907", date: "07/02/2026", dep: "13 - Marseille", dest: "06 - Nice", carrier: "SudExpress", status: "En attente", type: "Frigo" },
    ],

    documents: [
        { name: "POD_OT-8903.pdf", type: "Preuve de livraison", size: "1.2 Mo", date: "05/02/2026", ref: "OT-2026-8903" },
        { name: "CMR_SIGNED_8821.pdf", type: "Lettre de voiture", size: "0.8 Mo", date: "04/02/2026", ref: "OT-2026-8821" },
        { name: "INV_2026_FEB_NordCom.pdf", type: "Facture transport", size: "2.4 Mo", date: "01/02/2026", ref: "FAC-2026-004" },
        { name: "AUDIT_REPORT_JAN26.xlsx", type: "Rapport Audit", size: "45 Ko", date: "05/01/2026", ref: "AUD-2026-0042" },
    ],

    disputes: [
        { id: "LIT-26-003", date: "03/02/2026", carrier: "Alpina Retail", reason: "Marchandise abîmée", amount: "450 €", status: "En cours" },
        { id: "LIT-26-002", date: "28/01/2026", carrier: "HexaIndustrie", reason: "Retard livraison > 4h", amount: "120 €", status: "Clos" },
        { id: "LIT-26-001", date: "15/01/2026", carrier: "NordCom", reason: "Palette manquante", amount: "890 €", status: "Remboursé" },
    ],

    invoices: [
        { id: "FACT-2602-001", date: "01/02/2026", client: "Carrefour Supply", amount: "12 450 € HT", status: "Envoyée" },
        { id: "FACT-2602-002", date: "02/02/2026", client: "Amazon FL", amount: "8 230 € HT", status: "Brouillon" },
        { id: "FACT-2602-003", date: "03/02/2026", client: "Leroy Merlin Log", amount: "4 500 € HT", status: "Payée" },
    ]
};
