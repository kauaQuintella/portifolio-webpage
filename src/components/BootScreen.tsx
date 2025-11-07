import React from 'react';
// CORREÇÃO: Use um caminho relativo, já que aliases não estão configurados.
import '../styles/BootScreen.scss';
import audioFile from '../assets/sounds/ps2Intro.mp3';

const BootScreen = () => {
  const boxes = [];
  const hiddenIndexes = [40, 41, 46, 47, 48, 94, 95, 101, 102];
  const numBoxes = 112;

  for (let i = 0; i < numBoxes; i++) {
    // CORREÇÃO: Adicionada a tipagem React.CSSProperties
    const boxStyle: React.CSSProperties = {};
    const currentIndex = i + 1;

    if (hiddenIndexes.includes(currentIndex)) {
      // TS aceita 'hidden' para a propriedade visibility
      boxStyle.visibility = 'hidden';
    }

    const z = Math.floor(Math.random() * 20) - 20;
    boxStyle.transform = `translateZ(${z}vw)`;

    const lightness = 63 - Math.floor(Math.random() * 55);
    boxStyle.backgroundColor = `hsla(232, 21%, ${lightness}%, 0.95)`;

    boxes.push(
      <div className="box-container" key={i}>
        <div className="box" style={boxStyle}>
          <div className="top"></div>
          <div className="bottom"></div>
          <div className="left"></div>
          <div className="right"></div>
        </div>
      </div>
    );
  }

  return (
    
    <div className="screen">
      <audio autoPlay loop src={audioFile} />
      <div className="content">
        <p className="copyright">KauãPaes entertainment</p>
        <p className="branding">
          Portfolio Station
          <span className="is-small">®</span>
          {' '}
          2
        </p>
      </div>
      <div className="inner">
        <div className="inner-bg"></div>
        <div className="particles">
          <span></span>
          <span></span>
          <span></span>
        </div>
        {boxes}
      </div>
    </div>
  );
};

export default BootScreen;