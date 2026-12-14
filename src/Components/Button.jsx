import React from "react";

const button = (pass) => {
  return (
    <div>
      <button className={pass.className}>{pass.text}</button>
    </div>
  );
};

export default button;
