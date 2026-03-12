import { useState } from "react";
import { TextInput } from "../TextInput/TextInput";
import { StatsDisplay } from "../StatsDisplay/StatsDisplay";

function CharacterCounter({
    minWords = 25,
    maxWords = 100
}) {
  const [text, setText] = useState("");
  let words = text.split(" ").length;
  let read = (words-(words%3))/3;


  console.log(words)

  return (
    <>
      <div>
        <div>
          <TextInput onTextChange={setText} initialValue={text}></TextInput>
        </div>
        <div id={words < minWords || words > maxWords ? "red" : "green"}>
          <StatsDisplay
            stats={{
              characterCount: text.length,
              wordCount: text.split(" ").length,
              readingTime: read,
            }}
            showReadingTime={true}
          ></StatsDisplay>

        </div>
      </div>
    </>
  );
}

export default CharacterCounter;
