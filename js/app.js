const App = {
    state: {
        isAuthenticated: false,
        currentUser: null,
        currentRoute: 'login' // login, dashboard, billing/self-billing, billing/self-billing/audit
    },

    init: function () {
        // Check session
        const storedAuth = localStorage.getItem('transflow_auth');
        if (storedAuth) {
            this.state.isAuthenticated = true;
            this.state.currentUser = JSON.parse(storedAuth);

            // Check hash for initial route
            const hash = window.location.hash.replace('#', '');
            if (hash) {
                this.navigateTo(hash);
            } else {
                this.navigateTo('dashboard');
            }
        } else {
            this.navigateTo('login');
        }

        // Handle hash changes
        window.addEventListener('hashchange', () => {
            const hash = window.location.hash.replace('#', '');
            this.navigateTo(hash);
        });
    },

    navigateTo: function (route) {
        if (!route) route = 'dashboard';

        // Auth guard
        if (!this.state.isAuthenticated && route !== 'login') {
            this.state.currentRoute = 'login';
            window.location.hash = 'login';
            this.render();
            return;
        }

        if (this.state.isAuthenticated && route === 'login') {
            this.navigateTo('dashboard');
            return;
        }

        this.state.currentRoute = route;

        // Update hash if not already matches (to update URL for history)
        if (window.location.hash.replace('#', '') !== route) {
            window.location.hash = route;
        }

        this.render();
    },

    render: function () {
        const app = document.getElementById('app');
        const route = this.state.currentRoute;

        if (route === 'login') {
            app.innerHTML = Views.login();
        } else if (route === 'dashboard') {
            app.innerHTML = Views.dashboard();
        } else if (route === 'billing/self-billing') {
            app.innerHTML = Views.selfBillingList();
        } else if (route === 'billing/self-billing/audit') {
            app.innerHTML = Views.auditDeposit();
        } else if (route === 'exploitation') {
            app.innerHTML = Views.exploitation();
        } else if (route === 'charter') {
            app.innerHTML = Views.charter();
        } else if (route === 'documents') {
            app.innerHTML = Views.documents();
        } else if (route === 'settings') {
            app.innerHTML = Views.settings();
        } else if (route === 'billing/invoices') {
            app.innerHTML = Views.invoices();
        } else if (route.includes('billing/disputes')) {
            // Placeholder for disputes if needed or reuse dashboard
            app.innerHTML = Views.dashboard();
            // Reuse dashboard for now for litiges if not defined or implement simple
            // But I will implement a placeholder for it since I added it to implementation plan
            app.innerHTML = `
                <div class="app-layout">
                    ${Components.renderSidebar('billing/disputes')}
                    <div class="main-wrapper">
                         ${Components.renderHeader('Litiges', ['Facturation', 'Litiges'])}
                         <div class="content-area">
                            <h2 class="font-bold text-xl mb-4">Gestion des Litiges</h2>
                             <div class="table-container">
                                <table>
                                    <thead><tr><th>ID</th><th>Date</th><th>Transporteur</th><th>Motif</th><th>Montant</th><th>Statut</th></tr></thead>
                                    <tbody>
                                        ${MockData.disputes.map(d => `<tr><td class="font-mono text-xs">${d.id}</td><td>${d.date}</td><td>${d.carrier}</td><td>${d.reason}</td><td class="font-bold text-red-600">${d.amount}</td><td>${Components.renderStatusBadge(d.status)}</td></tr>`).join('')}
                                    </tbody>
                                </table>
                             </div>
                         </div>
                    </div>
             `;
        } else {
            // Default fallback
            app.innerHTML = Views.dashboard();
        }
    },

    handleLogin: function (e) {
        e.preventDefault();
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        if (email === 'demo@transflow.local' && password === 'Demo2026!') {
            this.state.isAuthenticated = true;
            this.state.currentUser = { email: email, name: 'Sophie Martin' };
            localStorage.setItem('transflow_auth', JSON.stringify(this.state.currentUser));
            this.navigateTo('dashboard');
        } else {
            alert("Identifiants incorrects (Essayez demo@transflow.local / Demo2026!)");
        }
    },

    logout: function () {
        this.state.isAuthenticated = false;
        this.state.currentUser = null;
        localStorage.removeItem('transflow_auth');
        this.navigateTo('login');
    },

    // --- Audit Upload Logic ---

    handleDragOver: function (e) {
        e.preventDefault();
        e.stopPropagation();
        document.getElementById('upload-zone').classList.add('drag-active');
    },

    handleDragLeave: function (e) {
        e.preventDefault();
        e.stopPropagation();
        document.getElementById('upload-zone').classList.remove('drag-active');
    },

    handleDrop: function (e) {
        e.preventDefault();
        e.stopPropagation();
        document.getElementById('upload-zone').classList.remove('drag-active');

        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            this.setFile(e.dataTransfer.files[0]);
        }
    },

    handleFileSelect: function (e) {
        if (e.target.files && e.target.files[0]) {
            this.setFile(e.target.files[0]);
        }
    },

    setFile: function (file) {
        const uiText = document.getElementById('upload-text');
        const uiName = document.getElementById('file-name');
        const btnStart = document.getElementById('btn-start-audit');

        uiText.innerHTML = "Fichier sélectionné :";
        uiName.textContent = file.name;
        uiName.classList.remove('hidden');
        btnStart.disabled = false;
    },

    startAudit: function () {
        const btnStart = document.getElementById('btn-start-audit');
        const processingUi = document.getElementById('processing-ui');
        const progressBar = document.getElementById('progress-bar');
        const processPercent = document.getElementById('process-percent');
        const uploadZone = document.getElementById('upload-zone');

        btnStart.disabled = true;
        btnStart.textContent = "Traitement en cours...";
        uploadZone.classList.add('hidden');
        processingUi.classList.remove('hidden');

        let width = 0;
        const interval = setInterval(() => {
            if (width >= 100) {
                clearInterval(interval);
                this.finishAudit();
            } else {
                width += Math.random() * 5; // variable speed
                if (width > 100) width = 100;
                progressBar.style.width = width + '%';
                processPercent.textContent = Math.round(width) + '%';
            }
        }, 100);
    },

    finishAudit: function () {
        // Show success toast
        const toast = document.createElement('div');
        toast.className = 'toast-container';
        toast.innerHTML = `
            <div class="toast success show">
                ${Icons.get('check-circle')}
                <div>
                    <div class="font-bold">Audit déposé avec succès</div>
                    <div class="text-xs">L'analyse est terminée.</div>
                </div>
            </div>
        `;
        document.body.appendChild(toast);
        setTimeout(() => toast.remove(), 4000);

        // Update UI
        document.getElementById('processing-ui').classList.add('hidden');
        document.getElementById('audit-results').classList.remove('hidden');

        const btnStart = document.getElementById('btn-start-audit');
        btnStart.textContent = "Nouvel audit";
        btnStart.onclick = () => window.location.reload(); // Reset simply
        btnStart.disabled = false;
    },

    downloadMockPdf: function (ref) {
        // Create a dummy PDF file (simulated as text file)
        const content = `FACTURE TRANSFLOW\n\nRéf: ${ref}\nDate: 05/02/2026\n\nCeci est un document de démonstration.`;
        const blob = new Blob([content], { type: 'application/pdf' }); // Mime type PDF but content is text
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `Facture_${ref}.pdf`; // Browser will treat it as a PDF download
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);

        // Toast notification
        const toast = document.createElement('div');
        toast.className = 'toast-container';
        toast.innerHTML = `
            <div class="toast show text-blue-600" style="border-left-color: #2563eb;">
                ${Icons.get('download')}
                <div>
                    <div class="font-bold">Téléchargement lancé</div>
                    <div class="text-xs">Le document ${ref}.pdf a été généré.</div>
                </div>
            </div>
        `;
        document.body.appendChild(toast);
        setTimeout(() => toast.remove(), 3000);
    },
};

// Start the app when ready
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});
