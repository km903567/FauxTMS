const Components = {
    renderSidebar: function (activeRoute) {
        return `
            <aside class="sidebar">
                <div class="sidebar-header">
                    <div class="brand-name">
                        ${Icons.get('logo')}
                        <span>TransFlow TMS</span>
                    </div>
                </div>
                <nav class="sidebar-nav">
                    <a href="#dashboard" class="nav-item ${activeRoute === 'dashboard' ? 'active' : ''}">
                        ${Icons.get('dashboard')}
                        <span>Tableau de bord</span>
                    </a>
                    
                    <div class="nav-group-label">Opérations</div>
                    <a href="#exploitation" class="nav-item">
                        ${Icons.get('package')}
                        <span>Exploitation</span>
                    </a>
                    <a href="#charter" class="nav-item">
                        ${Icons.get('truck')}
                        <span>Affrètement</span>
                    </a>
                    <a href="#documents" class="nav-item">
                        ${Icons.get('fileText')}
                        <span>Documents</span>
                    </a>

                    <div class="nav-group-label">Finances</div>
                    <div class="nav-group">
                        <div class="nav-item active" style="justify-content: space-between;">
                            <div style="display: flex; gap: 0.75rem; align-items: center;">
                                ${Icons.get('wallet')}
                                <span>Facturation</span>
                            </div>
                            ${Icons.get('chevronDown')}
                        </div>
                        <div class="nav-subgroup">
                            <a href="#billing/invoices" class="nav-subitem">Factures émises</a>
                            <a href="#billing/disputes" class="nav-subitem">Litiges</a>
                            <a href="#billing/self-billing" class="nav-subitem ${activeRoute.includes('billing/self-billing') ? 'active' : ''} text-white font-bold">
                                Suivi d'autofacturation
                            </a>
                        </div>
                    </div>

                    <div class="nav-group-label">Admin</div>
                    <a href="#settings" class="nav-item">
                        ${Icons.get('settings')}
                        <span>Paramètres</span>
                    </a>
                </nav>
            </aside>
        `;
    },

    renderHeader: function (title, breadcrumbs) {
        const breadcrumbHtml = breadcrumbs.map((b, i) => `
            <span>${b}</span>
            ${i < breadcrumbs.length - 1 ? Icons.get('chevronRight') : ''}
        `).join('');

        return `
            <header class="top-header">
                <div class="breadcrumbs">
                    ${breadcrumbHtml}
                </div>
                <div class="header-actions">
                    <div class="input-group" style="margin:0; width: 250px;">
                        <input type="text" class="form-control" placeholder="Rechercher un dossier, BL..." style="background:#f1f5f9; border:none;">
                    </div>
                    <button class="btn btn-secondary" style="padding: 6px;">
                        ${Icons.get('bell')}
                    </button>
                    <div class="user-profile" onclick="App.logout()">
                        <div class="user-avatar">SM</div>
                        <div style="font-size: 0.875rem;">
                            <div style="font-weight: 500;">Sophie Martin</div>
                            <div class="text-xs text-muted">Logix Transports</div>
                        </div>
                        ${Icons.get('chevronDown')}
                    </div>
                </div>
            </header>
        `;
    },

    renderStatusBadge: function (status) {
        let cls = 'badge-info';
        if (['Validé', 'Terminé', 'Accepté', 'Reçu', 'Payé'].includes(status)) cls = 'badge-success';
        if (['En vérification', 'En cours', 'À valider'].includes(status)) cls = 'badge-warning';
        if (['Contesté', 'Rejeté', 'Erreur'].includes(status)) cls = 'badge-error';

        return `<span class="badge ${cls}">${status}</span>`;
    }
};
