const Views = {
    login: function () {
        return `
            <div class="auth-container">
                <div class="auth-card animate-slide-in">
                    <div class="auth-logo">
                        <h1>${Icons.get('logo')} TransFlow TMS</h1>
                        <p class="text-muted">Portail Fournisseur & Affrétés</p>
                    </div>
                    <form onsubmit="App.handleLogin(event)">
                        <div class="input-group">
                            <label>Adresse e-mail</label>
                            <input type="email" id="email" class="form-control" value="demo@transflow.local" required>
                        </div>
                        <div class="input-group">
                            <label>Mot de passe</label>
                            <input type="password" id="password" class="form-control" value="Demo2026!" required>
                        </div>
                        <button type="submit" class="btn btn-primary w-full" style="margin-top: 1rem;">Se connecter</button>
                    </form>
                    <div class="text-center text-xs text-muted" style="margin-top: 1.5rem;">
                        <p>Centre d'aide • Mentions légales • v4.2.0 (2026)</p>
                    </div>
                </div>
            </div>
        `;
    },

    dashboard: function () {
        return `
            <div class="app-layout">
                ${Components.renderSidebar('dashboard')}
                <div class="main-wrapper">
                    ${Components.renderHeader('Tableau de bord', ['Accueil', 'Tableau de bord'])}
                    <div class="content-area">
                        <h2 class="font-bold mb-6" style="font-size: 1.5rem;">Vue d'ensemble</h2>
                        
                        <div class="stats-grid">
                            <div class="stat-card">
                                <div class="stat-title">Audits Self-billing</div>
                                <div class="stat-value">
                                    ${MockData.stats.selfBillingAudits}
                                    <span class="stat-change negative">+1 ajd</span>
                                </div>
                            </div>
                            <div class="stat-card">
                                <div class="stat-title">Pré-factures à valider</div>
                                <div class="stat-value">
                                    ${MockData.stats.preInvoices}
                                </div>
                            </div>
                            <div class="stat-card">
                                <div class="stat-title">Montant écarts détectés</div>
                                <div class="stat-value">
                                    ${MockData.stats.gapsAmount}
                                    <span class="stat-change positive">-12%</span>
                                </div>
                            </div>
                            <div class="stat-card">
                                <div class="stat-title">Litiges ouverts</div>
                                <div class="stat-value">
                                    ${MockData.stats.disputes}
                                </div>
                            </div>
                        </div>

                        <div class="table-container">
                            <div class="table-header-ctrl">
                                <h3 class="font-bold">Dernières activités</h3>
                                <button class="btn btn-secondary text-xs">Tout voir</button>
                            </div>
                            <table>
                                <thead>
                                    <tr>
                                        <th>Type</th>
                                        <th>Description</th>
                                        <th>Utilisateur</th>
                                        <th>Date</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${MockData.recentActivity.map(act => `
                                        <tr>
                                            <td>${Icons.get(act.icon)}</td>
                                            <td>${act.text}</td>
                                            <td>${act.user}</td>
                                            <td class="text-muted">${act.time}</td>
                                        </tr>
                                    `).join('')}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    selfBillingList: function () {
        return `
            <div class="app-layout">
                ${Components.renderSidebar('billing/self-billing')}
                <div class="main-wrapper">
                    ${Components.renderHeader('Suivi d\'autofacturation', ['Facturation', 'Suivi d\'autofacturation'])}
                    <div class="content-area">
                        <div class="flex justify-between items-center mb-6">
                            <h2 class="font-bold" style="font-size: 1.5rem;">Suivi d'autofacturation (Self-billing)</h2>
                            <button class="btn btn-primary" onclick="App.navigateTo('billing/self-billing/audit')">
                                ${Icons.get('upload')} Dépôt d'audit de facturation
                            </button>
                        </div>

                        <div class="page-tabs">
                            <div class="tab-item active">Vue d'ensemble</div>
                            <div class="tab-item">Contrats & Règles</div>
                            <div class="tab-item" onclick="App.navigateTo('billing/self-billing/audit')">Dépôt d'audit</div>
                            <div class="tab-item">Historique</div>
                        </div>

                        <div class="table-container animate-slide-in">
                            <div class="table-header-ctrl">
                                <div class="flex gap-4">
                                    <input type="text" class="form-control" placeholder="Filtrer par chargeur..." style="width: 200px;">
                                    <select class="form-control">
                                        <option>Tous les statuts</option>
                                        <option>Validé</option>
                                        <option>En vérification</option>
                                        <option>Contesté</option>
                                    </select>
                                </div>
                                <div class="text-sm text-muted">Affichage 1-5 sur 5</div>
                            </div>
                            <table>
                                <thead>
                                    <tr>
                                        <th>Référence</th>
                                        <th>Chargeur</th>
                                        <th>Période</th>
                                        <th>Date réception</th>
                                        <th class="text-right">Montant HT</th>
                                        <th>Statut</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${MockData.selfBills.map(bill => `
                                        <tr>
                                            <td class="font-mono text-xs">${bill.id}</td>
                                            <td class="font-bold">${bill.carrier}</td>
                                            <td>${bill.period}</td>
                                            <td>${bill.date}</td>
                                            <td class="text-right font-mono">${bill.amount}</td>
                                            <td>${Components.renderStatusBadge(bill.status)}</td>
                                            <td>
                                                <button class="btn btn-secondary" style="padding: 2px 8px; font-size: 12px;">Détails</button>
                                            </td>
                                        </tr>
                                    `).join('')}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    auditDeposit: function () {
        return `
            <div class="app-layout">
                ${Components.renderSidebar('billing/self-billing')}
                <div class="main-wrapper">
                    ${Components.renderHeader('Dépôt d\'audit', ['Facturation', 'Suivi d\'autofacturation', 'Audit'])}
                    <div class="content-area">
                        <div class="mb-6">
                            <a href="#billing/self-billing" class="text-sm text-muted" style="text-decoration:none;">&larr; Retour au suivi</a>
                            <h2 class="font-bold mt-2" style="font-size: 1.5rem;">Dépôt d'audit de facturation</h2>
                        </div>

                        <div class="page-tabs">
                            <div class="tab-item">Vue d'ensemble</div>
                            <div class="tab-item">Contrats & Règles</div>
                            <div class="tab-item active">Dépôt d'audit</div>
                            <div class="tab-item">Historique</div>
                        </div>

                        <div style="display: grid; grid-template-columns: 2fr 1fr; gap: 2rem;">
                            <!-- Main Upload Column -->
                            <div>
                                <div class="bg-white p-6 rounded-lg border border-slate-200 mb-6 animate-slide-in">
                                    <h3 class="font-bold mb-4">1. Import du fichier d'écarts</h3>
                                    <p class="text-sm text-muted mb-4">
                                        Importez votre fichier d'écarts (format .xlsx, .csv) pour lancer le rapprochement automatique.
                                        Le traitement peut prendre quelques minutes.
                                    </p>
                                    
                                    <div id="upload-zone" class="upload-area" ondragover="App.handleDragOver(event)" ondragleave="App.handleDragLeave(event)" ondrop="App.handleDrop(event)" onclick="document.getElementById('fileInput').click()">
                                        <span class="upload-icon">${Icons.get('fileText')}</span>
                                        <div id="upload-text">
                                            <span class="text-accent font-bold">Cliquez pour choisir</span> ou glissez votre fichier ici
                                        </div>
                                        <div id="file-name" class="hidden font-bold text-success mt-2"></div>
                                        <input type="file" id="fileInput" class="hidden" onchange="App.handleFileSelect(event)">
                                    </div>

                                    <!-- Processing UI (Hidden by default) -->
                                    <div id="processing-ui" class="hidden mt-6">
                                        <div class="flex justify-between text-sm mb-1">
                                            <span id="process-status">Analyse en cours...</span>
                                            <span id="process-percent">0%</span>
                                        </div>
                                        <div class="progress-container">
                                            <div id="progress-bar" class="progress-bar"></div>
                                        </div>
                                    </div>
                                </div>

                                <!-- Result Table (Hidden by default) -->
                                <div id="audit-results" class="hidden animate-slide-in">
                                    <div class="bg-white rounded-lg border border-slate-200 overflow-hidden">
                                        <div class="p-4 border-b border-slate-200 flex justify-between items-center bg-green-50">
                                            <div>
                                                <h3 class="font-bold text-success flex gap-2 items-center">
                                                    ${Icons.get('check-circle')} Audit terminé avec succès
                                                </h3>
                                                <p class="text-xs text-muted">ID: AUD-2026-0XXX • 7 écarts détectés</p>
                                            </div>
                                            <div class="flex gap-2">
                                                <button class="btn btn-secondary text-xs">Exporter rapport</button>
                                                <button class="btn btn-primary text-xs">Valider tout</button>
                                            </div>
                                        </div>
                                        <table>
                                            <thead>
                                                <tr>
                                                    <th>Réf. Transport</th>
                                                    <th>Motif écart</th>
                                                    <th>Attendu</th>
                                                    <th>Facturé</th>
                                                    <th>Écart</th>
                                                    <th>Statut</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                ${MockData.auditDiscrepancies.map(d => `
                                                    <tr>
                                                        <td class="font-mono text-xs">${d.ref}</td>
                                                        <td class="text-sm">${d.reason}</td>
                                                        <td class="text-right text-xs text-muted">${d.expected}</td>
                                                        <td class="text-right text-xs text-muted">${d.billed}</td>
                                                        <td class="text-right font-bold ${d.gap === '0,00 €' ? 'text-green-600' : 'text-red-600'}">${d.gap}</td>
                                                        <td>${Components.renderStatusBadge(d.status)}</td>
                                                    </tr>
                                                `).join('')}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>

                            <!-- Options Column -->
                            <div class="animate-slide-in delay-100">
                                <div class="bg-white p-6 rounded-lg border border-slate-200 sticky" style="top: 2rem;">
                                    <h3 class="font-bold mb-4">Paramètres d'audit</h3>
                                    
                                    <div class="input-group">
                                        <label>Chargeur concerné</label>
                                        <select class="form-control">
                                            <option>Choisir un chargeur...</option>
                                            ${MockData.carriers.map(c => `<option>${c.name}</option>`).join('')}
                                        </select>
                                    </div>

                                    <div class="input-group">
                                        <label>Période d'audit</label>
                                        <div class="flex gap-2">
                                            <input type="date" class="form-control w-full" value="2026-01-01">
                                            <input type="date" class="form-control w-full" value="2026-01-31">
                                        </div>
                                    </div>

                                    <div class="input-group mt-4">
                                        <label class="flex items-center gap-2" style="cursor:pointer">
                                            <input type="checkbox" checked>
                                            <span class="text-sm">Contestation auto. si écart confirmé</span>
                                        </label>
                                    </div>

                                    <div class="input-group">
                                        <label>Seuil de tolérance (€)</label>
                                        <input type="number" class="form-control" value="15">
                                    </div>

                                    <div class="mt-6 pt-4 border-t border-slate-100">
                                        <button id="btn-start-audit" class="btn btn-primary w-full" onclick="App.startAudit()" disabled>
                                            Lancer l'audit
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    // --- NEW SECTIONS ---

    exploitation: function () {
        return `
            <div class="app-layout">
                ${Components.renderSidebar('exploitation')}
                <div class="main-wrapper">
                    ${Components.renderHeader('Exploitation', ['Opérations', 'Exploitation'])}
                    <div class="content-area">
                        <div class="flex justify-between items-center mb-6">
                            <h2 class="font-bold text-xl">Ordres de Transport</h2>
                            <button class="btn btn-primary">+ Nouvel ordre</button>
                        </div>
                        
                        <div class="table-container animate-slide-in">
                            <div class="table-header-ctrl bg-slate-50">
                                <div class="flex gap-4 items-center">
                                    <span class="text-sm font-bold text-muted uppercase">Vues:</span>
                                    <button class="btn btn-secondary text-xs active">Tous les ordres</button>
                                    <button class="btn btn-secondary text-xs">À affréter</button>
                                    <button class="btn btn-secondary text-xs">En retard</button>
                                </div>
                                <div class="input-group" style="margin:0; width: 250px;">
                                    <input type="text" class="form-control" placeholder="Rechercher un OT, une ville...">
                                </div>
                            </div>
                            <table>
                                <thead>
                                    <tr>
                                        <th>ID Transport</th>
                                        <th>Date</th>
                                        <th>Départ</th>
                                        <th>Arrivée</th>
                                        <th>Transporteur</th>
                                        <th>Type</th>
                                        <th>Statut</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${MockData.transportOrders.map(ot => `
                                        <tr>
                                            <td class="font-mono font-bold text-accent cursor-pointer text-xs">${ot.id}</td>
                                            <td class="text-xs text-muted">${ot.date}</td>
                                            <td class="font-medium">${ot.dep}</td>
                                            <td class="font-medium">${ot.dest}</td>
                                            <td>${ot.carrier}</td>
                                            <td><span class="badge badge-info">${ot.type}</span></td>
                                            <td>
                                                <span class="badge ${ot.status === 'Livré' ? 'badge-success' : ot.status === 'Retard' ? 'badge-error' : ot.status === 'À affréter' ? 'badge-warning' : 'badge-info'}">
                                                    ${ot.status}
                                                </span>
                                            </td>
                                            <td><button class="btn btn-secondary text-xs py-1">Gérer</button></td>
                                        </tr>
                                    `).join('')}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    charter: function () {
        return `
            <div class="app-layout">
                ${Components.renderSidebar('charter')}
                <div class="main-wrapper">
                    ${Components.renderHeader('Affrètement', ['Opérations', 'Affrètement'])}
                    <div class="content-area">
                        <div class="bg-blue-900 text-white p-6 rounded-lg mb-6 flex justify-between items-center relative overflow-hidden">
                            <div class="relative z-10">
                                <h2 class="font-bold text-xl mb-2">Bourse de Fret Interne</h2>
                                <p class="text-blue-200">5 ordres en attente d'attribution aujourd'hui.</p>
                            </div>
                            <div style="opacity:0.2; transform:scale(3); position:absolute; right:20px;">
                                ${Icons.get('truck')}
                            </div>
                        </div>

                        <div class="grid grid-cols-3 gap-6">
                            <!-- Left: List -->
                            <div class="col-span-2">
                                <h3 class="font-bold mb-4">Demandes non couvertes</h3>
                                <div class="flex flex-col gap-3">
                                    ${MockData.transportOrders.filter(o => o.status === 'À affréter' || o.status === 'En attente').map(o => `
                                        <div class="bg-white p-4 rounded border border-slate-200 hover:border-blue-500 cursor-pointer transition-colors shadow-sm">
                                            <div class="flex justify-between mb-2">
                                                <span class="font-bold text-sm">${o.dep} &rarr; ${o.dest}</span>
                                                <span class="badge badge-warning">Urgent</span>
                                            </div>
                                            <div class="flex justify-between items-center text-xs text-muted">
                                                <span>${o.type} • ${o.date}</span>
                                                <span class="font-bold text-lg text-slate-800">450 €</span>
                                            </div>
                                        </div>
                                    `).join('')}
                                    <div class="bg-white p-4 rounded border border-slate-200 opacity-75">
                                        <div class="flex justify-between mb-2">
                                            <span class="font-bold text-sm">94 - Créteil &rarr; 69 - Lyon</span>
                                            <span class="badge badge-info">J+2</span>
                                        </div>
                                        <div class="flex justify-between items-center text-xs text-muted">
                                            <span>Palette 80x120 • 350kg</span>
                                            <span class="font-bold text-lg text-slate-800">-- €</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <!-- Right: Map Placeholder -->
                            <div class="bg-slate-100 rounded border border-slate-200 p-4 flex items-center justify-center text-center">
                                <div>
                                    <div class="text-slate-300 mb-2" style="transform: scale(2); display:inline-block;">${Icons.get('map')}</div>
                                    <p class="text-sm text-muted font-bold">Carte des disponibilités</p>
                                    <p class="text-xs text-muted mt-2">Sélectionnez un ordre pour voir les transporteurs à proximité.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    documents: function () {
        return `
            <div class="app-layout">
                ${Components.renderSidebar('documents')}
                <div class="main-wrapper">
                    ${Components.renderHeader('Documents', ['Opérations', 'GED'])}
                    <div class="content-area">
                        <h2 class="font-bold text-xl mb-6">Gestion Électronique des Documents</h2>
                        
                        <div class="flex gap-4 mb-6">
                            <div class="p-4 bg-white border border-slate-200 rounded w-full flex items-center gap-3 cursor-pointer hover:bg-slate-50">
                                <div class="text-yellow-500">${Icons.get('folder')}</div>
                                <div>
                                    <div class="font-bold text-sm">Factures Fournisseurs</div>
                                    <div class="text-xs text-muted">128 fichiers</div>
                                </div>
                            </div>
                            <div class="p-4 bg-white border border-slate-200 rounded w-full flex items-center gap-3 cursor-pointer hover:bg-slate-50">
                                <div class="text-yellow-500">${Icons.get('folder')}</div>
                                <div>
                                    <div class="font-bold text-sm">Preuves de livraison (POD)</div>
                                    <div class="text-xs text-muted">2,405 fichiers</div>
                                </div>
                            </div>
                            <div class="p-4 bg-white border border-slate-200 rounded w-full flex items-center gap-3 cursor-pointer hover:bg-slate-50">
                                <div class="text-yellow-500">${Icons.get('folder')}</div>
                                <div>
                                    <div class="font-bold text-sm">Contrats Cadres</div>
                                    <div class="text-xs text-muted">12 fichiers</div>
                                </div>
                            </div>
                        </div>

                        <h3 class="font-bold mb-4 text-sm uppercase text-muted">Fichiers récents</h3>
                        <div class="bg-white border border-slate-200 rounded overflow-hidden">
                            <table>
                                <thead>
                                    <tr>
                                        <th style="width: 40px;"></th>
                                        <th>Nom du fichier</th>
                                        <th>Type</th>
                                        <th>Référence dossier</th>
                                        <th>Date</th>
                                        <th>Taille</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${MockData.documents.map(doc => `
                                        <tr>
                                            <td class="text-center text-muted">${Icons.get('fileText')}</td>
                                            <td class="font-medium text-sm text-blue-600 cursor-pointer hover:underline">${doc.name}</td>
                                            <td class="text-sm">${doc.type}</td>
                                            <td class="text-sm font-mono bg-slate-100 rounded px-2 py-1 inline-block">${doc.ref}</td>
                                            <td class="text-sm text-muted">${doc.date}</td>
                                            <td class="text-sm text-muted">${doc.size}</td>
                                            <td><button class="btn btn-secondary py-1 px-2 text-xs" onclick="App.downloadMockPdf('${doc.name}')">${Icons.get('download')}</button></td>
                                        </tr>
                                    `).join('')}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    invoices: function () {
        return `
            <div class="app-layout">
                ${Components.renderSidebar('billing/invoices')}
                <div class="main-wrapper">
                    ${Components.renderHeader('Factures émises', ['Facturation', 'Factures Client'])}
                    <div class="content-area">
                        <div class="flex justify-between items-center mb-6">
                            <h2 class="font-bold text-xl">Facturation Client</h2>
                            <button class="btn btn-primary">Éditer une facture</button>
                        </div>
                        <div class="table-container">
                            <table>
                                <thead>
                                    <tr>
                                        <th>N° Facture</th>
                                        <th>Client</th>
                                        <th>Date émission</th>
                                        <th class="text-right">Montant HT</th>
                                        <th>Statut</th>
                                        <th></th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${MockData.invoices.map(inv => `
                                        <tr>
                                            <td class="font-mono text-sm">${inv.id}</td>
                                            <td class="font-medium">${inv.client}</td>
                                            <td>${inv.date}</td>
                                            <td class="text-right font-bold">${inv.amount}</td>
                                            <td>${Components.renderStatusBadge(inv.status)}</td>
                                            <td class="text-right">
                                                <button class="btn btn-secondary text-xs text-blue-600 border-blue-200 hover:border-blue-500" onclick="App.downloadMockPdf('${inv.id}')">
                                                    ${Icons.get('download')} PDF
                                                </button>
                                            </td>
                                        </tr>
                                    `).join('')}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    settings: function () {
        return `
            <div class="app-layout">
                 ${Components.renderSidebar('settings')}
                 <div class="main-wrapper">
                    ${Components.renderHeader('Paramètres', ['Admin', 'Paramètres'])}
                    <div class="content-area" style="max-width: 800px;">
                        <h2 class="font-bold text-xl mb-6">Mon Profil & Préférences</h2>
                        
                        <div class="bg-white p-6 rounded border border-slate-200 mb-6">
                            <h3 class="font-bold mb-4 pb-2 border-b border-slate-100">Informations Personnelles</h3>
                            <div class="grid grid-cols-2 gap-4">
                                <div class="input-group">
                                    <label>Nom complet</label>
                                    <input type="text" class="form-control" value="Sophie Martin">
                                </div>
                                <div class="input-group">
                                    <label>Email</label>
                                    <input type="email" class="form-control" value="demo@transflow.local" disabled>
                                </div>
                                <div class="input-group">
                                    <label>Fonction</label>
                                    <input type="text" class="form-control" value="Responsable Facturation">
                                </div>
                                <div class="input-group">
                                    <label>Téléphone</label>
                                    <input type="text" class="form-control" value="+33 6 12 34 56 78">
                                </div>
                            </div>
                        </div>

                        <div class="bg-white p-6 rounded border border-slate-200 mb-6">
                             <h3 class="font-bold mb-4 pb-2 border-b border-slate-100">Notifications</h3>
                             <div class="flex flex-col gap-3">
                                <label class="flex items-center gap-3 cursor-pointer">
                                    <input type="checkbox" checked class="w-4 h-4">
                                    <span>M'avertir lors de la réception d'un nouvel audit self-billing</span>
                                </label>
                                <label class="flex items-center gap-3 cursor-pointer">
                                    <input type="checkbox" checked class="w-4 h-4">
                                    <span>Rapport hebdomadaire des litiges</span>
                                </label>
                                <label class="flex items-center gap-3 cursor-pointer">
                                    <input type="checkbox" class="w-4 h-4">
                                    <span>Alertes SMS pour les retards critiques (+4h)</span>
                                </label>
                             </div>
                        </div>

                        <div class="flex justify-end gap-3">
                            <button class="btn btn-secondary">Annuler</button>
                            <button class="btn btn-primary">Enregistrer les modifications</button>
                        </div>
                    </div>
                 </div>
            </div>
        `;
    }
};
