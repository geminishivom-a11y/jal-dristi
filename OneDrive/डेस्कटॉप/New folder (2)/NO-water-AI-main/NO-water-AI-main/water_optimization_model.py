import numpy as np
import pandas as pd
from sklearn.ensemble import RandomForestRegressor
from sklearn.preprocessing import StandardScaler
import joblib
import random
from datetime import datetime

class WaterOptimizationModel:
    def __init__(self):
        self.model = RandomForestRegressor(
            n_estimators=100,
            max_depth=10,
            random_state=42,
            n_jobs=-1
        )
        self.scaler = StandardScaler()
        self.is_trained = False
        
    def generate_training_data(self, n_samples=1000):
        """Generate synthetic training data for water optimization"""
        np.random.seed(42)
        
        # Environmental factors
        temperature = np.random.uniform(15, 45, n_samples)  # Ambient temperature (°C)
        humidity = np.random.uniform(30, 80, n_samples)    # Humidity (%)
        water_stress_index = np.random.uniform(1, 10, n_samples)  # Water scarcity index
        
        # Data center metrics
        server_load = np.random.uniform(20, 95, n_samples)  # Server utilization (%)
        chip_temp = np.random.uniform(45, 85, n_samples)    # Chip temperature (°C)
        cooling_efficiency = np.random.uniform(0.6, 0.95, n_samples)  # Cooling efficiency
        
        # Location factors
        location_water_cost = np.random.uniform(0.5, 5.0, n_samples)  # $/liter
        renewable_energy = np.random.uniform(0, 1, n_samples)  # Renewable energy availability
        
        # Create features matrix
        X = np.column_stack([
            temperature, humidity, water_stress_index,
            server_load, chip_temp, cooling_efficiency,
            location_water_cost, renewable_energy
        ])
        
        # Generate target: water conservation score (0-10, higher is better)
        # Complex relationship based on all factors
        water_score = (
            (10 - water_stress_index) * 0.25 +  # Lower water stress = higher score
            (100 - server_load) * 0.15 +        # Lower load = better efficiency
            (85 - chip_temp) * 0.20 +           # Lower temp = better cooling
            cooling_efficiency * 3.0 +          # Higher efficiency = better score
            (5.0 - location_water_cost) * 0.10 + # Lower cost = better
            renewable_energy * 2.0 +            # More renewable = better
            (45 - temperature) * 0.05 +         # Moderate temp = better
            (60 - humidity) * 0.05              # Moderate humidity = better
        )
        
        # Add some noise and ensure realistic bounds
        water_score = np.clip(water_score + np.random.normal(0, 0.5, n_samples), 0, 10)
        
        return X, water_score
    
    def train(self):
        """Train the water optimization model"""
        print("Training water optimization model...")
        X, y = self.generate_training_data(2000)
        
        # Scale features
        X_scaled = self.scaler.fit_transform(X)
        
        # Train model
        self.model.fit(X_scaled, y)
        self.is_trained = True
        
        # Save model
        joblib.dump(self.model, 'water_optimization_model.pkl')
        joblib.dump(self.scaler, 'water_scaler.pkl')
        
        print("Model trained and saved successfully!")
        return self.evaluate_model(X, y)
    
    def evaluate_model(self, X, y):
        """Evaluate model performance"""
        X_scaled = self.scaler.transform(X)
        predictions = self.model.predict(X_scaled)
        
        # Calculate metrics
        mse = np.mean((y - predictions) ** 2)
        rmse = np.sqrt(mse)
        mae = np.mean(np.abs(y - predictions))
        r2 = 1 - (np.sum((y - predictions) ** 2) / np.sum((y - np.mean(y)) ** 2))
        
        return {
            'RMSE': rmse,
            'MAE': mae,
            'R²': r2,
            'Samples': len(y)
        }
    
    def predict_water_score(self, features):
        """Predict water conservation score for given features"""
        if not self.is_trained:
            # Load pre-trained model if available
            try:
                self.model = joblib.load('water_optimization_model.pkl')
                self.scaler = joblib.load('water_scaler.pkl')
                self.is_trained = True
            except:
                # Train new model if none exists
                self.train()
        
        # Scale features
        features_scaled = self.scaler.transform([features])
        
        # Predict
        score = self.model.predict(features_scaled)[0]
        score = max(0, min(10, score))  # Clamp between 0-10
        
        return score
    
    def get_feature_importance(self):
        """Get feature importance for model interpretability"""
        if not self.is_trained:
            self.train()
            
        feature_names = [
            'Temperature', 'Humidity', 'Water Stress Index',
            'Server Load', 'Chip Temperature', 'Cooling Efficiency',
            'Water Cost', 'Renewable Energy'
        ]
        
        importances = self.model.feature_importances_
        feature_importance = dict(zip(feature_names, importances))
        
        return feature_importance

# Create and train the model
if __name__ == "__main__":
    model = WaterOptimizationModel()
    metrics = model.train()
    print(f"Model Performance: {metrics}")
    
    # Test prediction
    test_features = [25, 50, 3, 70, 65, 0.85, 1.5, 0.7]  # Sample features
    score = model.predict_water_score(test_features)
    print(f"Test prediction score: {score:.2f}")
    
    # Show feature importance
    importance = model.get_feature_importance()
    print("\nFeature Importance:")
    for feature, imp in sorted(importance.items(), key=lambda x: x[1], reverse=True):
        print(f"{feature}: {imp:.3f}")