import React from 'react';
import styles from './Map.module.css';

interface FarmMetrics {
  harvest: number;
  cattleFood: number;
  farmSize: number;
  equipment: number;
}

const Map = () => {
  const metrics: FarmMetrics = {
    harvest: 1250,
    cattleFood: 850,
    farmSize: 320,
    equipment: 42
  };

  const companyValues = [
    {
      title: "Mission",
      content: "Quality is Not an Accident, Miracle or an Assumed Thing, but it is Continuous"
    },
    {
      title: "Vision",
      content: "Being Trustworthy is The Most Efficient Way of generating and Retaining Long-Term"
    },
    {
      title: "Quality",
      content: "Being Quality Conscious Organization And Team, All Our Products Produced"
    },
    {
      title: "Packing",
      content: "Packing is Carried Out in APEDA Approved Pack House in Hygienic Packaging Material"
    }
  ];

  return (
    <div className={styles.dashboard}>
      {/* Header */}
      <header className={styles.header}>
        <h1 className={styles.title}>Global Provider of Agriculture Supplies</h1>
      </header>

      {/* Metrics Grid */}
      <section className={styles.metrics}>
        <div className={styles.metricCard}>
          <div className={styles.metricValue}>{metrics.harvest.toLocaleString()}</div>
          <div className={styles.metricLabel}>Tons of Harvest</div>
        </div>
        
        <div className={styles.metricCard}>
          <div className={styles.metricValue}>{metrics.cattleFood.toLocaleString()}</div>
          <div className={styles.metricLabel}>Units of Cattle Food</div>
        </div>
        
        <div className={styles.metricCard}>
          <div className={styles.metricValue}>{metrics.farmSize.toLocaleString()}</div>
          <div className={styles.metricLabel}>Hectares of Farm</div>
        </div>
        
        <div className={styles.metricCard}>
          <div className={styles.metricValue}>{metrics.equipment.toLocaleString()}</div>
          <div className={styles.metricLabel}>Units of Equipment</div>
        </div>
      </section>

      {/* Map Section */}
      <section className={styles.map}>
        <div className={styles.mapContainer}>
          <img 
            src="/home/map.png" 
            alt="Farm Locations Across India" 
            className={styles.mapImage}
          />
        </div>
      </section>

      {/* Values Section - Side by side in one section */}
      <section className={styles.values}>
        <h2 className={styles.sectionTitle}>Our Values & Commitment</h2>
        <div className={styles.valuesGrid}>
          <div className={styles.valueColumn}>
            <div className={styles.valueItem}>
              <h3 className={styles.valueTitle}>Mission</h3>
              <p className={styles.valueContent}>
                Quality is Not an Accident, Miracle or an Assumed Thing, but it is Continuous
              </p>
            </div>
            <div className={styles.valueItem}>
              <h3 className={styles.valueTitle}>Vision</h3>
              <p className={styles.valueContent}>
                Being Trustworthy is The Most Efficient Way of generating and Retaining Long-Term
              </p>
            </div>
          </div>
          <div className={styles.valueColumn}>
            <div className={styles.valueItem}>
              <h3 className={styles.valueTitle}>Quality</h3>
              <p className={styles.valueContent}>
                Being Quality Conscious Organization And Team, All Our Products Produced
              </p>
            </div>
            <div className={styles.valueItem}>
              <h3 className={styles.valueTitle}>Packing</h3>
              <p className={styles.valueContent}>
                Packing is Carried Out in APEDA Approved Pack House in Hygienic Packaging Material
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Map;