import React, { useActionState } from "react";
import Explaination from "./Explaination.jsx";
import { explainCode } from "../actions/action.js";

function CodeExplainComponent() {
  const [formState, formAction, isPending] = useActionState(explainCode, null);

  let explainationText;
  if (isPending) {
    explainationText = "Thinking...";
  } else if (formState && formState.success) {
    explainationText = formState.data.explaination;
  } else if (formState && formState.success === false) {
    explainationText = formState.error;
  }

  return (
    <div>
      <form className="w-full flex flex-col gap-8 mt-8" action={formAction}>
        <select
          name="language"
          id="lang"
          className="w-full border border-gray-300 rounded-md p-2"
        >
          <option value=" ">Choose Language</option>
          <option value="JavaScript">JavaScript</option>
          <option value="TypeScript">TypeScript</option>
          <option value="Python">Python</option>
          <option value="Java">Java</option>
          <option value=" ">Other</option>
        </select>
        <textarea
          name="code"
          id=""
          rows={5}
          className="w-full p-2 border border-gray-300 rounded-md"
          placeholder="Paste your code here.."
          required
        />
        <button
          type="submit"
          disabled={isPending}
          className="w-full cursor-pointer bg-cyan-600 p-2 rounded-md text-white font-bold"
        >
          {isPending ? "Explaining.." : "Explain"}
        </button>
      </form>
      <Explaination explaination={explainationText} />
    </div>
  );
}

export default CodeExplainComponent;
