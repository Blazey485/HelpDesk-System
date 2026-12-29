const RuleBook = () => {
  /*- psudo code
  1. 
    Write a UL list (bullets) with short desc
  
  2. Make a long div that is popup saying "Viktig, les før du sender" and make it on click expand. 


    
  
  */
  return (
    <div className="max-w-40 min-w-0 flex text-white justify-center items-center">
      <p>
        alltid skjekk om ditt spørsmål er unik og helst ikke send inn noe som
        har blitt <b>løst, sendt inn, eller jobbes med</b>
      </p>
    </div>
  );
};

export default RuleBook;
