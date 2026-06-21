/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { 
  Compass, 
  Move, 
  ChevronRight, 
  Calculator,
  RefreshCw
} from 'lucide-react';
import { Point2D } from '../types';

export default function GeometricSimulator() {
  // Translasi State
  const [tx, setTx] = useState<number>(3);
  const [ty, setTy] = useState<number>(2);

  // Default original shape vertices
  const originalVertices: Point2D[] = useMemo(() => {
    return [
      { x: -3, y: -2, label: 'A' },
      { x: -1, y: -2, label: 'B' },
      { x: -2, y: 1, label: 'C' }
    ];
  }, []);

  // Transformed vertices calculation
  const transformedVertices: Point2D[] = useMemo(() => {
    return originalVertices.map(v => {
      const nx = v.x + tx;
      const ny = v.y + ty;
      return { x: nx, y: ny, label: `${v.label}'` };
    });
  }, [originalVertices, tx, ty]);

  // Dimensions of SVG coordinate grid
  const width = 360;
  const height = 360;
  const scaleX = width / 16;  // grid ranges from -8 to 8
  const scaleY = height / 16;

  // Convert Cartesian to SVG coordinates (X: -8 to 8 -> SVG offset, Y: -8 to 8 -> SVG inverted offset)
  const cartesianToSvg = (x: number, y: number) => {
    const svgX = (x + 8) * scaleX;
    const svgY = (8 - y) * scaleY;
    return { x: svgX, y: svgY };
  };

  // Convert shape to SVG coordinates path points string
  const getPointsPathString = (pts: Point2D[]) => {
    if (pts.length === 0) return '';
    const converted = pts.map(p => {
      const { x, y } = cartesianToSvg(p.x, p.y);
      return `${x},${y}`;
    });
    return converted.join(' ') + ' ' + converted[0]; // close path
  };

  // Render relative vectors (arrows) for Translation
  const renderTranslationVectors = () => {
    return (
      <g opacity="0.75" id="translasi-vektor-g">
        {originalVertices.map((v, idx) => {
          const orig = cartesianToSvg(v.x, v.y);
          const trans = cartesianToSvg(transformedVertices[idx].x, transformedVertices[idx].y);
          
          return (
            <g key={`vector-${idx}`}>
              <line 
                x1={orig.x} 
                y1={orig.y} 
                x2={trans.x} 
                y2={trans.y} 
                className="stroke-amber-500 stroke-2 stroke-dasharray-[3,2]" 
              />
              {/* Simple inline Arrow indicator pointing to transformed value */}
              <circle cx={trans.x} cy={trans.y} r="3.5" className="fill-amber-500" />
            </g>
          );
        })}
      </g>
    );
  };

  // Equation formulation in Indonesian
  const fInfo = {
    title: 'Translasi (Pergeseran)',
    symbol: `T(${tx}, ${ty})`,
    desc: `Setiap titik dirumpun koordinat digeser sejauh ${tx} satuan mendatar (X) dan ${ty} satuan tegak (Y).`,
    formula: `P(x, y) \\xrightarrow{T(a,b)} P'(x + a, y + b)`
  };

  // Reset simulator variables
  const handleReset = () => {
    setTx(3);
    setTy(2);
  };

  // Helper arrays for coordinate grid numbers (-7 to 7)
  const gridTicks = [-7, -6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6, 7];

  return (
    <div className="bg-white rounded-3xl border border-blue-100 overflow-hidden shadow-xl shadow-blue-500/5 grid grid-cols-1 lg:grid-cols-12 gap-0" id="sandbox-container">
      
      {/* LEFT: Transformation selection and Parameters Config (5-cols) */}
      <div className="lg:col-span-5 p-6 lg:p-8 bg-slate-50 border-r border-slate-100 flex flex-col justify-between" id="sandbox-controls-left">
        <div>
          {/* Section Header */}
          <div className="flex items-center gap-2 mb-4" id="sandbox-label-header">
            <span className="px-2 py-1 bg-blue-100 text-blue-600 font-bold text-xs rounded-full">
              PRODUK UTAMA
            </span>
            <span className="text-slate-500 text-xs font-medium flex items-center gap-1">
              • Interactive Sandbox
            </span>
          </div>

          <h3 className="text-2xl font-bold text-slate-800 tracking-tight leading-tight mb-2">
            Aplikasi Simulator GeoConnect (Translasi)
          </h3>
          <p className="text-slate-600 text-sm mb-6">
            Eksplorasi virtual Geometri Translasi (Pergeseran) kelas IX. Atur parameter pergeseran untuk melihat visual bayangan segitiga secara langsung pada koordinat kartesius.
          </p>

          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 mb-6" id="parameters-panel">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-4 flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5" /> Parameter Translasi
            </h4>

            <div className="space-y-4" id="translasi-sliders">
              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700 mb-1">
                  <span>Geser Mendatar (Tx)</span>
                  <span className="font-mono text-blue-600 font-bold">{tx > 0 ? `+${tx}` : tx}</span>
                </div>
                <input
                  id="slider-tx"
                  type="range"
                  min="-4"
                  max="5"
                  step="1"
                  value={tx}
                  onChange={(e) => setTx(parseInt(e.target.value))}
                  className="w-full accent-blue-600 h-1.5 bg-slate-100 rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-400 font-mono mt-1">
                  <span>Kiri (-4)</span>
                  <span>Kanan (+5)</span>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700 mb-1">
                  <span>Geser Tegak (Ty)</span>
                  <span className="font-mono text-blue-600 font-bold">{ty > 0 ? `+${ty}` : ty}</span>
                </div>
                <input
                  id="slider-ty"
                  type="range"
                  min="-4"
                  max="5"
                  step="1"
                  value={ty}
                  onChange={(e) => setTy(parseInt(e.target.value))}
                  className="w-full accent-blue-600 h-1.5 bg-slate-100 rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-400 font-mono mt-1">
                  <span>Bawah (-4)</span>
                  <span>Atas (+5)</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Math Formula Card details */}
        <div className="mt-2" id="math-formula-box">
          <div className="bg-slate-900 text-white rounded-2xl p-4 font-mono text-xs">
            <div className="flex justify-between items-center mb-2 text-[10px] text-slate-400 uppercase tracking-widest border-b border-slate-800 pb-1.5">
              <span>Formulasi Konseptual</span>
              <span className="bg-indigo-500/20 text-indigo-400 px-1.5 py-0.5 rounded font-bold">{fInfo.symbol}</span>
            </div>
            
            <p className="text-[13px] text-blue-300 font-bold mb-1 font-mono text-center">
              {fInfo.formula}
            </p>
            <p className="text-[10px] text-slate-300 leading-relaxed font-sans mt-2">
              {fInfo.desc}
            </p>
          </div>
          
          <button
            onClick={handleReset}
            className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-blue-600 font-semibold px-2 py-1 bg-white hover:bg-slate-100 rounded-lg mt-3 border border-slate-200 transition"
          >
            <RefreshCw className="w-3 h-3" /> Reset Simulator
          </button>
        </div>
      </div>

      {/* RIGHT: Visual Canvas Grid (7-cols) */}
      <div className="lg:col-span-7 p-6 lg:p-8 flex flex-col items-center justify-center bg-slate-50/50" id="sandbox-visuals-right">
        
        {/* SVG Cartesian Canvas frame */}
        <div className="relative bg-white p-3 rounded-2xl border border-slate-100 shadow-md max-w-full" style={{ width: width + 26 }}>
          {/* Label status quadrants */}
          <span className="absolute top-4 left-5 text-[9px] font-bold text-slate-300 uppercase select-none tracking-wider font-mono">Q-II (-/+)</span>
          <span className="absolute top-4 right-5 text-[9px] font-bold text-slate-300 uppercase select-none tracking-wider font-mono">Q-I (+/+)</span>
          <span className="absolute bottom-4 left-5 text-[9px] font-bold text-slate-300 uppercase select-none tracking-wider font-mono">Q-III (-/-)</span>
          <span className="absolute bottom-4 right-5 text-[9px] font-bold text-slate-300 uppercase select-none tracking-wider font-mono">Q-IV (+/-)</span>

          <svg 
            width={width} 
            height={height} 
            viewBox={`0 0 ${width} ${height}`} 
            className="border border-slate-100 bg-slate-50/20 select-none overflow-visible"
            id="cartesian-svg"
          >
            {/* 1. Behind Overlay Grid Layout */}
            <g id="grid-lines-svg">
              {gridTicks.map((val) => {
                const tickX = cartesianToSvg(val, 0);
                const tickY = cartesianToSvg(0, val);
                return (
                  <React.Fragment key={`grid-${val}`}>
                    {/* Vertical gridline */}
                    <line 
                      x1={tickX.x} y1={0} x2={tickX.x} y2={height} 
                      className="stroke-slate-100 stroke-[1px]" 
                    />
                    {/* Horizontal gridline */}
                    <line 
                      x1={0} y1={tickY.y} x2={width} y2={tickY.y} 
                      className="stroke-slate-100 stroke-[1px]" 
                    />
                  </React.Fragment>
                );
              })}
            </g>

            {/* 2. Primary Axes (X and Y with Arrow indicator) */}
            <g id="axes-lines-svg">
              {/* x-axis */}
              <line 
                x1={0} y1={height / 2} x2={width} y2={height / 2} 
                className="stroke-slate-400 stroke-[2px]" 
              />
              {/* y-axis */}
              <line 
                x1={width / 2} y1={0} x2={width / 2} y2={height} 
                className="stroke-slate-400 stroke-[2px]" 
              />

              {/* Origin dot */}
              <circle cx={width/2} cy={height/2} r="4" className="fill-slate-600" />
              <text x={width/2 + 6} y={height/2 + 14} className="text-[10px] font-bold text-slate-400">O(0)</text>

              {/* Axis Label */}
              <text x={width - 15} y={height / 2 - 6} className="text-xs font-bold text-slate-500 font-mono">X</text>
              <text x={width / 2 + 8} y={15} className="text-xs font-bold text-slate-500 font-mono">Y</text>
            </g>

            {/* 3. Ticks labelling */}
            <g id="axes-ticks-labels" className="text-[8px] font-bold font-mono fill-slate-300">
              {gridTicks.filter(t => t % 2 === 0).map((val) => {
                const ptX = cartesianToSvg(val, 0);
                const ptY = cartesianToSvg(0, val);
                return (
                  <React.Fragment key={`label-${val}`}>
                    {/* X ticks */}
                    <text x={ptX.x - 4} y={height/2 + 10}>{val}</text>
                    {/* Y ticks */}
                    {val !== 0 && <text x={width/2 + 5} y={ptY.y + 3}>{val}</text>}
                  </React.Fragment>
                );
              })}
            </g>

            {/* 4. Projections & Vectors */}
            {renderTranslationVectors()}

            {/* 5. Draw Shapes (Original & Transformed) */}
            {/* Original Shape (Triangle) - Light Blue */}
            <polygon 
              points={getPointsPathString(originalVertices)} 
              className="fill-blue-500/10 stroke-blue-500 stroke-2" 
              id="poly-original"
            />

            {/* Transformed Shape (Triangle) - Purple Indigo */}
            <polygon 
              points={getPointsPathString(transformedVertices)} 
              className="fill-indigo-600/15 stroke-indigo-600 stroke-[2.5px] stroke-dasharray-[1,0]" 
              id="poly-transformed-animate"
            />

            {/* 6. Vertex Points Labels (Rendering exact values) */}
            {originalVertices.map((v, idx) => {
              const svgPt = cartesianToSvg(v.x, v.y);
              return (
                <g key={`orig-lbl-${idx}`}>
                  <circle cx={svgPt.x} cy={svgPt.y} r="4.5" className="fill-blue-500 stroke-[1.5px] stroke-white" />
                  <text 
                    x={svgPt.x + 6} 
                    y={svgPt.y - 6} 
                    className="text-[9px] font-extrabold fill-blue-700 font-sans"
                  >
                    {v.label}({v.x},{v.y})
                  </text>
                </g>
              );
            })}

            {transformedVertices.map((v, idx) => {
              const svgPt = cartesianToSvg(v.x, v.y);
              return (
                <g key={`trans-lbl-${idx}`}>
                  <circle cx={svgPt.x} cy={svgPt.y} r="4.5" className="fill-indigo-600 stroke-[1.5px] stroke-white" />
                  <text 
                    x={svgPt.x + 6} 
                    y={svgPt.y - 6} 
                    className="text-[9.5px] font-black fill-indigo-800 font-sans"
                  >
                    {v.label}({v.x},{v.y})
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Dynamic calculation tables */}
        <div className="w-full mt-5 bg-white border border-slate-100 rounded-2xl p-4 shadow-sm" id="calculations-table">
          <h5 className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center justify-between">
            <span>Daftar Koordinat & Perhitungan Nilai</span>
            <span className="flex items-center gap-1 text-[10px] text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full lowercase font-sans font-medium">
              <Calculator className="w-3 w-3" /> Live Calc
            </span>
          </h5>

          <div className="grid grid-cols-3 gap-2 text-center text-xs font-semibold text-slate-500 mb-1.5 border-b border-slate-100 pb-1">
            <span className="text-left font-sans">Titik Asal (A,B,C)</span>
            <span>Operasi / Rumus</span>
            <span className="text-right font-sans">Titik Bayangan (A',B',C')</span>
          </div>

          <div className="space-y-1.5">
            {originalVertices.map((v, idx) => {
              const tv = transformedVertices[idx];
              const operationDesc = `+(${tx}), +(${ty})`;

              return (
                <div 
                  key={`calc-row-${idx}`}
                  className="grid grid-cols-3 gap-2 items-center text-xs text-slate-700 py-1 px-2 rounded-lg bg-slate-50 font-mono hover:bg-slate-100/75 transition duration-150"
                >
                  <span className="text-left font-bold text-blue-600">
                    {v.label}({v.x}, {v.y})
                  </span>
                  
                  <span className="text-[10px] text-slate-400 font-semibold flex items-center justify-center gap-1">
                    <ChevronRight className="w-3 h-3 text-blue-600" />
                    {operationDesc}
                  </span>

                  <span className="text-right font-bold text-indigo-700">
                    {tv.label}({tv.x}, {tv.y})
                  </span>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}
