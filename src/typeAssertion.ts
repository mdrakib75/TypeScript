let anything : any;

   anything = 222;
   (anything as string)

   const KgtoGMconverter = (input: number | string ) : 
   string | number | undefined => {

    if(typeof input === "number") {
        return input * 1000;
    }else if (typeof input === "string"){
        const [value] =input.split("")
        return `convert output is: ${Number(value)*1000}`;
    }

   }

   const result1 = KgtoGMconverter(2) as number;
   console.log({result1});
   const result2 = KgtoGMconverter("2 Kg") as string;
   console.log({result2});