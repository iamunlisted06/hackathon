import FoodRecommendationCard from '../FoodRecommendationCard/FoodRecommendationCard';
import './SmartDashboard.css';

const MOCK_RECOMMENDATIONS = [
  {
    id: '1',
    name: 'Roasted Veggie & Quinoa Bowl',
    calories: 420,
    healthScore: 98,
    imageUrl: '/bowl.png',
    reason: 'Based on your recent post-workout needs and low fiber intake today.'
  },
  {
    id: '2',
    name: 'Green Detox Smoothie',
    calories: 210,
    healthScore: 95,
    imageUrl: '/smoothie.png',
    reason: 'Perfect for your morning hydration goal and packed with vitamins.'
  }
];

export default function SmartDashboard() {
  return (
    <section className="dashboard container" id="dashboard">
      <div className="dashboard-header flex-between">
        <h2>Your <span className="gradient-text">Smart Dashboard</span></h2>
        <div className="streak-badge">
          🔥 5 Day Healthy Streak!
        </div>
      </div>
      
      <div className="dashboard-grid">
        <div className="stats-panel glass-panel">
          <h3>Today's Insights</h3>
          <div className="stats-content">
            <div className="stat-circle pulse-effect flex-center">
              <div>
                <span className="stat-value">1,450</span>
                <span className="stat-label">kcal left</span>
              </div>
            </div>
            <ul className="stats-list">
              <li>
                <span className="stat-name">Protein</span>
                <div className="progress-bar"><div className="progress" style={{ width: '65%', background: '#ff6b35' }}></div></div>
              </li>
              <li>
                <span className="stat-name">Carbs</span>
                <div className="progress-bar"><div className="progress" style={{ width: '40%', background: '#f7c59f' }}></div></div>
              </li>
              <li>
                <span className="stat-name">Fat</span>
                <div className="progress-bar"><div className="progress" style={{ width: '80%', background: '#2ec4b6' }}></div></div>
              </li>
            </ul>
          </div>
        </div>

        <div className="recommendations-panel" id="recommendations">
          <h3>Contextual Recommendations</h3>
          <p className="subtitle">AI-curated meals based on your current biometric data and time of day.</p>
          <div className="cards-grid">
            {MOCK_RECOMMENDATIONS.map(rec => (
              <FoodRecommendationCard 
                key={rec.id}
                name={rec.name}
                calories={rec.calories}
                healthScore={rec.healthScore}
                imageUrl={rec.imageUrl}
                reason={rec.reason}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
