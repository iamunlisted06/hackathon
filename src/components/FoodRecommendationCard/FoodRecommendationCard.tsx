import Image from 'next/image';
import './FoodRecommendationCard.css';

interface FoodRecommendationCardProps {
  name: string;
  calories: number;
  healthScore: number;
  imageUrl: string;
  reason: string;
}

export default function FoodRecommendationCard({
  name,
  calories,
  healthScore,
  imageUrl,
  reason
}: FoodRecommendationCardProps) {
  return (
    <div className="food-card glass-panel">
      <div className="food-card-image-wrapper">
        <Image 
          src={imageUrl} 
          alt={name} 
          fill 
          className="food-card-image"
          style={{ objectFit: 'cover' }}
        />
        <div className="health-badge">
          {healthScore}% Match
        </div>
      </div>
      <div className="food-card-content">
        <h3 className="food-card-title">{name}</h3>
        <p className="food-card-calories">{calories} kcal</p>
        <p className="food-card-reason">{reason}</p>
        <button className="btn-primary add-btn">Log Meal</button>
      </div>
    </div>
  );
}
