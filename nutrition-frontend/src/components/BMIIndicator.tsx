export interface BMIIndicatorProps {
  bmi: number;
  category: string;
  position: number;
}

export default function BMIIndicator({ bmi, category, position }: BMIIndicatorProps) {
  return (
    <div
      style={{
        background: '#ffffff',
        borderRadius: '20px',
        padding: '30px',
        boxShadow: '0 10px 25px rgba(0,0,0,0.15)',
        width: '100%',
        boxSizing: 'border-box',
        fontFamily: 'Arial, Helvetica, sans-serif',
      }}
    >
      {/* Heading */}

      <div
        style={{
          marginBottom: '30px',
        }}
      >
        <h2
          style={{
            margin: 0,
            fontSize: '30px',
            fontWeight: 700,
            color: '#222',
          }}
        >
          BMI Indicator
        </h2>

        <p
          style={{
            marginTop: '6px',
            color: '#666',
            fontSize: '16px',
          }}
        >
          Body Mass Index
        </p>
      </div>

      {/* BMI Number */}

      <div
        style={{
          textAlign: 'center',
          marginBottom: '60px',
        }}
      >
        <h1
          style={{
            margin: 0,
            fontSize: '72px',
            color: '#16a34a',
          }}
        >
          {bmi.toFixed(1)}
        </h1>

        <p
          style={{
            fontSize: '22px',
            fontWeight: 600,
            marginTop: '10px',
          }}
        >
          {category}
        </p>
      </div>

      {/* Indicator */}

      <div
        style={{
          position: 'relative',
          marginBottom: '20px',
        }}
      >
        {/* Arrow */}

        <div
          style={{
            position: 'absolute',
            left: `${position}%`,
            top: '-32px',
            transform: 'translateX(-50%)',
            fontSize: '34px',
            transition: 'all 0.7s ease',
          }}
        >
          ▼
        </div>

        {/* Gradient Bar */}

        <div
          style={{
            width: '100%',
            height: '22px',
            borderRadius: '12px',
            overflow: 'hidden',
            display: 'flex',
          }}
        >
          <div
            style={{
              width: '18.5%',
              background: '#60A5FA',
            }}
          />

          <div
            style={{
              width: '31.5%',
              background: '#22C55E',
            }}
          />

          <div
            style={{
              width: '20%',
              background: '#FACC15',
            }}
          />

          <div
            style={{
              flex: 1,
              background: '#EF4444',
            }}
          />
        </div>
      </div>
      
      {/* Labels */}

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '18.5% 31.5% 20% 30%',
          marginTop: '18px',
          fontWeight: 600,
          color: '#555',
          fontSize: 'clamp(10px, 3vw, 15px)',
          gap: 0,
        }}
      >
        <div style={{ textAlign: 'left', overflowWrap: 'anywhere' }}>
          Underweight
        </div>

        <div style={{ textAlign: 'center', overflowWrap: 'anywhere' }}>
          Normal
        </div>

        <div style={{ textAlign: 'center', overflowWrap: 'anywhere' }}>
          Overweight
        </div>

        <div style={{ textAlign: 'right', overflowWrap: 'anywhere' }}>
          Obese
        </div>
      </div>



      {/* Scale */}

        <div
          style={{
            position: 'relative',
            height: '20px',
            marginTop: '12px',
            fontSize: 'clamp(11px, 2.8vw, 13px)',
            color: '#777',
          }}
        >
          <span style={{
            position: 'absolute',
            left: '0%',
            transform: 'translateX(0)',
          }}>
            0
          </span>

          <span style={{
            position: 'absolute',
            left: '18.5%',
            transform: 'translateX(-50%)',
          }}>
            18.5
          </span>

          <span style={{
            position: 'absolute',
            left: '50%',
            transform: 'translateX(-50%)',
          }}>
            25
          </span>

          <span style={{
            position: 'absolute',
            left: '70%',
            transform: 'translateX(-50%)',
          }}>
            30
          </span>

          <span style={{
            position: 'absolute',
            right: '0%',
            transform: 'translateX(0)',
          }}>
            40+
          </span>
        </div>

    </div>
  );
}