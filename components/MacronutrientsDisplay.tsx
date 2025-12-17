import React from "react";

type MacronutrientsDisplayProps = {
  all: number;
  carbs: number;
  fats: number;
  protein: number;
};

const MacronutrientsDisplay: React.FC<MacronutrientsDisplayProps> = ({
  all,
  carbs,
  fats,
  protein,
}) => {
  // Berechnung der Prozentwerte
  const carbsProzent =
    !isNaN(all) && all !== 0 ? Math.round((carbs / all) * 100) : 0;

  const fatsProzent =
    !isNaN(all) && all !== 0 ? Math.round((fats / all) * 100) : 0;

  const proteinProzent =
    !isNaN(all) && all !== 0 ? Math.round((protein / all) * 100) : 0;

  return (
    <>
      <div className="text-center">Insgesamt {all}kcal</div>
      <div className="grid grid-cols-3 gap-4 mt-4">
        <div className="flex flex-col items-center justify-center ml-20">
          <div
            className="text-primary radial-progress mb-2"
            style={{ "--value": carbsProzent } as React.CSSProperties}
            role="progressbar"
          >
            {carbsProzent}%
          </div>
          <div>Carbs</div>
          {carbs}kcal
        </div>
        <div className="flex flex-col items-center justify-center">
          <div
            className="text-primary radial-progress mb-2"
            style={{ "--value": fatsProzent } as React.CSSProperties}
            role="progressbar"
          >
            {fatsProzent}%
          </div>
          <div>Fats</div>
          {fats}kcal
        </div>
        <div className="flex flex-col items-center justify-center mr-20">
          <div
            className="text-primary radial-progress mb-2"
            style={{ "--value": proteinProzent } as React.CSSProperties}
            role="progressbar"
          >
            {proteinProzent}%
          </div>
          <div>Protein</div>
          {protein}kcal
        </div>
      </div>
    </>
  );
};

export default MacronutrientsDisplay;
