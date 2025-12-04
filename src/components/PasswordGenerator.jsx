import React, { useEffect, useState } from "react";

const PasswordGenerator = () => {
  const [value, setValue] = useState(8);
  const [uppercase, setUppercase] = useState(false);
  const [lowercase, setLowercase] = useState(false);
  const [numbers, setNumbers] = useState(false);
  const [symbols, setSymbols] = useState(false);
  const [strength, setStrength] = useState("");
  const [generatedPassword, setGeneratedPassword] = useState("");

  const generatePassword = () => {
    let password = "";
    let chars = "";

    if (uppercase) chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (lowercase) chars += "abcdefghijklmnopqrstuvwxyz";
    if (numbers) chars += "0123456789";
    if (symbols) chars += "!@#$%^&*()_+{}[]<>?|/~";

    if (chars.length == 0) {
      //   alert("please select atleast one field");
      setGeneratedPassword("");
      return;
    }

    for (let i = 0; i < value; i++) {
      password += chars[Math.floor(Math.random() * chars.length)];
    }
    setGeneratedPassword(password);
    console.log(password);
  };

  useEffect(() => {
    generatePassword();
  }, [uppercase, value, lowercase, numbers, symbols]);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedPassword);
    alert("successfully copied");
  };

  const checkStrength = (pwd) => {
    let strengthValue = 0;

    if (pwd.length >= 8) strengthValue++;
    if (pwd.length >= 12) strengthValue++;
    if (uppercase && lowercase) strengthValue++;
    if (numbers) strengthValue++;
    if (symbols) strengthValue++;

    if (strengthValue <= 2) setStrength("Weak");
    else if (strengthValue <= 4) setStrength("Medium");
    else setStrength("Strong");
  };

  useEffect(() => {
    checkStrength(generatedPassword);
  }, [generatedPassword]);

  return (
    <ul className="list-disc pl-6 h-[400px] w-[400px] border rounded-2xl flex flex-col justify-center m-auto mt-18 ">
      <div className="flex flex-col justify-center m-auto gap-1">
        <div>
          <div>
            <input
              type="text"
              placeholder="Generated Password..."
              value={generatedPassword}
              className="border p-1.5 rounded mb-5 "
              readOnly
            />
            <button
              className="border p-[7px] relative right-2 bg-black text-white cursor-pointer rounded"
              onClick={copyToClipboard}
            >
              Copy
            </button>
          </div>
        </div>
        <li>
          <div className="flex flex-col">
            <label>Password length: {value}</label>
            <input
              type="range"
              min="0"
              max="50"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              className="w-fit"
            />
          </div>
        </li>
        <li>
          <input type="checkbox" onChange={() => setUppercase(!uppercase)} />
          Uppercase
        </li>
        <li>
          <input type="checkbox" onChange={() => setLowercase(!lowercase)} />
          Lowercase
        </li>
        <li>
          <input type="checkbox" onChange={() => setNumbers(!numbers)} />
          Numbers
        </li>
        <li>
          <input type="checkbox" onChange={() => setSymbols(!symbols)} />
          Symbols
        </li>

        <button
          className="border-2 mt-5 p-1 rounded bg-green-500 text-white border-black w-[200px]"
          onClick={generatePassword}
        >
          Generate Password
        </button>

        <p className="mt-2 font-semibold">
          Password Strength:
          <span
            className={
              strength === "Weak"
                ? "text-red-500"
                : strength === "Medium"
                ? "text-yellow-500"
                : "text-green-500"
            }
          >
            {strength}
          </span>
        </p>
      </div>
    </ul>
  );
};

export default PasswordGenerator;
