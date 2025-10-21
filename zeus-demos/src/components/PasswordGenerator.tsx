import usePasswordStore from "../passwordStore"

const PasswordGenerator = () => {

  const {
    length,
    includeNumbers,
    includeSymbols,
    includeUppercase,
    includeLowercase,
    generatedPassword, 
    setLength,
    toggleNumbers,
    toggleSymbols,
    toggleUppercase,
    toggleLowercase,
    generatePassword,
  } = usePasswordStore();


  const doAnything = () => {
    // console.log(length);
    console.log(generatedPassword);

    // console.log('l',includeLowercase);
    // console.log('u',includeUppercase);
    // console.log('s',includeSymbols);
    // console.log('n',includeNumbers);
  }

  // doAnything();
  return (
    <div className="min-h-screen flex justify-center items-center">
      <div className="bg-white w-[60%] p-8 shadow-lg">
        <div className="text-left flex flex-col space-y-4">
          <h3 className="font-bold text-3xl text-gray-800">password Generator</h3>
          <label
          htmlFor="password"
          >
           <span className="text-md font-light">password Length</span> 
          <input
            onChange={(e) => setLength(Number(e.target.value))}
            className="w-full p-2 border border-gray-400 rounded"
            type="text"
            name="password"
            value={length}
            placeholder="Enter Password Length"
          />
          </label>
          
          <div className="w-full space-y-2">
            <label
            className="flex items-center space-x-2"
            >
              <input
                onChange={toggleNumbers}
                checked={includeNumbers}
                type="checkbox"
                name="numbers"
              />
              <span className="text-sm text-gray-500">Include Numbers</span>
            </label>

            <label
            className="flex items-center space-x-2"
            >
              <input
                onChange={toggleSymbols}
                checked={includeSymbols}
                type="checkbox"
                name="symbols"
              />
              <span className="text-sm text-gray-500">Include Symbols</span>
            </label>


            <label
            className="flex items-center space-x-2"
            >
              <input
                onChange={toggleUppercase}
                checked={includeUppercase}
                type="checkbox"
                name="uppercase"
              />
              <span className="text-sm text-gray-500">Include Uppercase</span>
            </label>

            <label
            className="flex items-center space-x-2"
            >
              <input
                onChange={toggleLowercase}
                checked={includeLowercase}
                type="checkbox"
                name="lowercase"
              />
              <span className="text-sm text-gray-500">Include Lowercase</span>
            </label>
          </div>

          <button
          onClick={generatePassword}
          className="bg-blue-500 text-white p-2 rounded"
          >
            Generate Password
          </button>

          {generatedPassword && (<div className="text-center text-xl bg-gray-300 rounded p-2">
            {generatedPassword}
          </div>)}

        </div>
      </div>

    </div>
  )
}

export default PasswordGenerator