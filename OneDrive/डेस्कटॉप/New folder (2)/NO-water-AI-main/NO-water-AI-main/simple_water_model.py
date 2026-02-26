import random
import json
from datetime import datetime

class SimpleWaterModel:
    def __init__(self):
        # Pre-defined weights for different factors
        self.weights = {
            'water_stress': -0.25,      # Higher stress = lower score
            'server_load': -0.15,       # Higher load = lower score  
            'chip_temp': -0.20,         # Higher temp = lower score
            'cooling_efficiency': 3.0,  # Higher efficiency = higher score
            'water_cost': -0.10,        # Higher cost = lower score
            'renewable_energy': 2.0,    # More renewable = higher score
            'temperature': -0.05,       # Extreme temps = lower score
            'humidity': -0.05           # Extreme humidity = lower score
        }
    
    def predict_water_score(self, features):
        """
        Predict water conservation score (0-10) based on features:
        [temperature, humidity, water_stress, server_load, chip_temp, 
         cooling_efficiency, water_cost, renewable_energy]
        """
        temp, humidity, water_stress, server_load, chip_temp, cooling_eff, water_cost, renewable = features
        
        # Calculate weighted score
        score = 5.0  # Base score
        
        score += water_stress * self.weights['water_stress']
        score += server_load * self.weights['server_load'] 
        score += chip_temp * self.weights['chip_temp']
        score += cooling_eff * self.weights['cooling_efficiency']
        score += water_cost * self.weights['water_cost']
        score += renewable * self.weights['renewable_energy']
        score += abs(25 - temp) * self.weights['temperature']  # Optimal temp = 25°C
        score += abs(50 - humidity) * self.weights['humidity']  # Optimal humidity = 50%
        
        # Add some randomness for realism
        score += random.uniform(-0.5, 0.5)
        
        # Clamp between 0 and 10
        return max(0, min(10, score))
    
    def get_recommendations(self, features):
        """Generate water conservation recommendations"""
        temp, humidity, water_stress, server_load, chip_temp, cooling_eff, water_cost, renewable = features
        
        recommendations = []
        
        if water_stress > 7:
            recommendations.append("⚠️ High water stress detected. Consider workload migration to water-rich regions.")
        
        if server_load > 80:
            recommendations.append("⚠️ High server load. Optimize resource allocation to reduce water consumption.")
            
        if chip_temp > 75:
            recommendations.append("⚠️ Chip temperature critical. Activate emergency cooling protocols.")
            
        if cooling_eff < 0.7:
            recommendations.append("⚠️ Cooling efficiency suboptimal. Maintenance recommended.")
            
        if water_cost > 3:
            recommendations.append("⚠️ High water costs. Consider alternative cooling methods.")
            
        if renewable < 0.3:
            recommendations.append("💡 Low renewable energy usage. Increase solar/wind power integration.")
            
        if not recommendations:
            recommendations.append("✅ Optimal water conservation conditions. System running efficiently.")
            
        return recommendations
    
    def simulate_chip_cooling(self, chip_temp, load):
        """Simulate advanced chip-based cooling system"""
        # Advanced cooling simulation
        cooling_methods = {
            'liquid_cooling': {
                'efficiency': 0.95,
                'water_usage': 0.3,  # liters per hour per chip
                'temp_reduction': 25  # °C reduction
            },
            'immersion_cooling': {
                'efficiency': 0.98,
                'water_usage': 0.1,
                'temp_reduction': 35
            },
            'hybrid_system': {
                'efficiency': 0.92,
                'water_usage': 0.2,
                'temp_reduction': 30
            }
        }
        
        # Select optimal cooling method based on conditions
        if chip_temp > 80:
            method = 'immersion_cooling'
        elif chip_temp > 70 and load > 75:
            method = 'hybrid_system'
        else:
            method = 'liquid_cooling'
            
        selected = cooling_methods[method]
        
        return {
            'method': method.replace('_', ' ').title(),
            'efficiency': selected['efficiency'],
            'water_usage': selected['water_usage'],
            'temp_reduction': selected['temp_reduction'],
            'new_temp': max(35, chip_temp - selected['temp_reduction']),
            'water_saved': round(selected['water_usage'] * 0.7, 2)  # 30% water savings vs traditional
        }
    
    def domestic_heat_utilization(self, waste_heat):
        """Calculate domestic heat utilization potential"""
        applications = {
            'water_heating': {
                'efficiency': 0.85,
                'households_served': int(waste_heat * 0.3),
                'energy_saved': waste_heat * 0.85
            },
            'space_heating': {
                'efficiency': 0.75,
                'households_served': int(waste_heat * 0.2),
                'energy_saved': waste_heat * 0.75
            },
            'industrial_process': {
                'efficiency': 0.90,
                'households_served': int(waste_heat * 0.1),
                'energy_saved': waste_heat * 0.90
            }
        }
        
        return {
            'total_waste_heat': waste_heat,
            'applications': applications,
            'total_households_benefited': sum(app['households_served'] for app in applications.values()),
            'total_energy_recovered': sum(app['energy_saved'] for app in applications.values())
        }

# Demo function
def demo_model():
    model = SimpleWaterModel()
    
    # Sample data center scenario
    features = [28, 45, 4, 65, 72, 0.82, 1.8, 0.65]  # [temp, humidity, stress, load, chip_temp, cooling_eff, water_cost, renewable]
    
    score = model.predict_water_score(features)
    recommendations = model.get_recommendations(features)
    cooling_simulation = model.simulate_chip_cooling(features[4], features[3])  # chip_temp, load
    heat_utilization = model.domestic_heat_utilization(1500)  # 1500 kW waste heat
    
    print("=== WATER OPTIMIZATION MODEL DEMO ===")
    print(f"Water Conservation Score: {score:.2f}/10")
    print("\nRecommendations:")
    for rec in recommendations:
        print(f"  {rec}")
    
    print(f"\nChip Cooling Simulation:")
    print(f"  Method: {cooling_simulation['method']}")
    print(f"  Efficiency: {cooling_simulation['efficiency']*100:.1f}%")
    print(f"  Water Usage: {cooling_simulation['water_usage']:.2f} L/hour/chip")
    print(f"  Temperature Reduction: {cooling_simulation['temp_reduction']}°C")
    print(f"  New Chip Temperature: {cooling_simulation['new_temp']}°C")
    print(f"  Water Saved: {cooling_simulation['water_saved']:.2f} L/hour/chip")
    
    print(f"\nDomestic Heat Utilization:")
    print(f"  Total Waste Heat: {heat_utilization['total_waste_heat']} kW")
    print(f"  Households Benefited: {heat_utilization['total_households_benefited']}")
    print(f"  Energy Recovered: {heat_utilization['total_energy_recovered']:.1f} kW")
    
    return {
        'score': score,
        'recommendations': recommendations,
        'cooling': cooling_simulation,
        'heat_utilization': heat_utilization
    }

if __name__ == "__main__":
    demo_model()