import { Component } from '@angular/core';

const categories = [
  { name: 'Robes', pct: 42, color: 'var(--gold)' },
  { name: 'Manteaux', pct: 28, color: 'var(--rose)' },
  { name: 'Pantalons', pct: 18, color: 'var(--slate)' },
  { name: 'Accessoires', pct: 12, color: 'var(--charcoal)' },
];

@Component({
  selector: 'app-admin-analytics',
  standalone: true,
  imports: [],
  template: `
    <div class="animate-fade-in-up">
      <div class="page-header">
        <h1>Statistiques</h1>
        <p>Analyse de performance</p>
      </div>
      <div class="analytics-grid">
        <div class="admin-card">
          <div class="card-title">Ventes par catégorie</div>
          <div class="bars">
            @for (c of categories; track c.name) {
              <div class="bar-row">
                <div class="bar-name">{{ c.name }}</div>
                <div class="bar-track">
                  <div class="bar-prog" [style.width.%]="c.pct" [style.background]="c.color"></div>
                </div>
                <div class="bar-pct">{{ c.pct }}%</div>
              </div>
            }
          </div>
        </div>
        <div class="admin-card">
          <div class="card-title">Taux de conversion</div>
          <div class="conversion-center">
            <div class="conversion-value">3.8%</div>
            <div class="conversion-label">Visiteurs → Acheteurs</div>
            <div class="conversion-trend">↑ +0.4% vs mois dernier</div>
          </div>
        </div>
        <div class="admin-card">
          <div class="card-title">Revenus mensuels</div>
          <div class="revenue-list">
            <div class="revenue-item"><span>Femme</span><span>89.4K €</span></div>
            <div class="revenue-item"><span>Homme</span><span>44.4K €</span></div>
            <div class="revenue-item"><span>Accessoires</span><span>14.4K €</span></div>
          </div>
        </div>
        <div class="admin-card">
          <div class="card-title">Retours</div>
          <div class="conversion-center">
            <div class="conversion-value" style="color:var(--danger)">4.2%</div>
            <div class="conversion-label">Taux de retour</div>
            <div class="conversion-trend" style="color:var(--success)">↓ -0.8% vs mois dernier</div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .page-header h1 { font-family: var(--font-display); font-size: 2rem; font-weight: 300; }
    .page-header p { font-size: 0.8rem; color: var(--slate); margin-bottom: 24px; }
    .analytics-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
    .admin-card { background: white; padding: 28px; border: 1px solid rgba(0,0,0,0.06); }
    .card-title { font-family: var(--font-display); font-size: 1.2rem; font-weight: 300; margin-bottom: 20px; padding-bottom: 12px; border-bottom: 1px solid var(--light-gray); }
    .bars { display: flex; flex-direction: column; gap: 16px; }
    .bar-row { display: grid; grid-template-columns: 90px 1fr 40px; align-items: center; gap: 12px; font-size: 0.8rem; }
    .bar-track { height: 8px; background: var(--light-gray); }
    .bar-prog { height: 100%; transition: width 0.6s ease; }
    .bar-pct { font-size: 0.75rem; color: var(--slate); text-align: right; }
    .conversion-center { text-align: center; padding: 24px 0; }
    .conversion-value { font-family: var(--font-display); font-size: 4rem; font-weight: 300; color: var(--gold); }
    .conversion-label { font-size: 0.7rem; letter-spacing: 2px; text-transform: uppercase; color: var(--slate); margin: 8px 0; }
    .conversion-trend { font-size: 0.78rem; color: var(--success); }
    .revenue-list { display: flex; flex-direction: column; gap: 14px; }
    .revenue-item { display: flex; justify-content: space-between; font-size: 0.85rem; padding-bottom: 14px; border-bottom: 1px solid var(--light-gray); &:last-child { border: none; } span:last-child { font-weight: 600; } }
  `]
})
export class AdminAnalyticsComponent {
  categories = categories;
}
