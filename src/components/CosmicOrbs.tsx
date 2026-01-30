export const CosmicOrbs = () => {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Primary cyan orb */}
      <div 
        className="cosmic-orb w-96 h-96 bg-primary/30"
        style={{ 
          top: '10%', 
          left: '5%',
          animationDelay: '0s'
        }} 
      />
      
      {/* Secondary purple orb */}
      <div 
        className="cosmic-orb w-[500px] h-[500px] bg-secondary/20"
        style={{ 
          top: '50%', 
          right: '-10%',
          animationDelay: '2s',
          animationDuration: '12s'
        }} 
      />
      
      {/* Accent orb */}
      <div 
        className="cosmic-orb w-72 h-72 bg-accent/20"
        style={{ 
          bottom: '10%', 
          left: '30%',
          animationDelay: '4s',
          animationDuration: '10s'
        }} 
      />
      
      {/* Aurora effect */}
      <div className="aurora" />
    </div>
  );
};
