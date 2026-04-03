"use client";

import { useState } from "react";

export default function TireFinder() {
  const [width, setWidth] = useState("");
  const [ratio, setRatio] = useState("");
  const [diameter, setDiameter] = useState("");

  return (
    <section id="finder" className="py-20 bg-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">Find Your Perfect Tires</h2>
          <p className="text-neutral-400 max-w-2xl mx-auto">
            Enter your tire size to browse compatible options
          </p>
        </div>
        <div className="bg-neutral-900 rounded-2xl p-8 border border-neutral-700 max-w-3xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div>
              <label className="block text-neutral-400 text-sm mb-2">Width</label>
              <select
                value={width}
                onChange={(e) => setWidth(e.target.value)}
                className="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-orange-500"
              >
                <option value="">Select</option>
                <option value="185">185</option>
                <option value="195">195</option>
                <option value="205">205</option>
                <option value="215">215</option>
                <option value="225">225</option>
                <option value="235">235</option>
                <option value="245">245</option>
                <option value="255">255</option>
                <option value="265">265</option>
                <option value="275">275</option>
                <option value="285">285</option>
              </select>
            </div>
            <div>
              <label className="block text-neutral-400 text-sm mb-2">Ratio</label>
              <select
                value={ratio}
                onChange={(e) => setRatio(e.target.value)}
                className="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-orange-500"
              >
                <option value="">Select</option>
                <option value="35">35</option>
                <option value="40">40</option>
                <option value="45">45</option>
                <option value="50">50</option>
                <option value="55">55</option>
                <option value="60">60</option>
                <option value="65">65</option>
                <option value="70">70</option>
                <option value="75">75</option>
              </select>
            </div>
            <div>
              <label className="block text-neutral-400 text-sm mb-2">Diameter</label>
              <select
                value={diameter}
                onChange={(e) => setDiameter(e.target.value)}
                className="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-orange-500"
              >
                <option value="">Select</option>
                <option value="15">R15</option>
                <option value="16">R16</option>
                <option value="17">R17</option>
                <option value="18">R18</option>
                <option value="19">R19</option>
                <option value="20">R20</option>
                <option value="21">R21</option>
                <option value="22">R22</option>
              </select>
            </div>
            <div className="flex items-end">
              <button className="w-full bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors">
                Search
              </button>
            </div>
          </div>
          <div className="flex items-center justify-center gap-4 text-neutral-500 text-sm">
            <span>Example:</span>
            <span className="bg-neutral-800 px-3 py-1 rounded">225</span>
            <span className="text-orange-500">/</span>
            <span className="bg-neutral-800 px-3 py-1 rounded">45</span>
            <span className="text-orange-500">R</span>
            <span className="bg-neutral-800 px-3 py-1 rounded">18</span>
          </div>
        </div>
        <div className="mt-8 text-center">
          <p className="text-neutral-400">
            Not sure about your tire size?{" "}
            <a href="#" className="text-orange-500 hover:text-orange-400 underline">
              Learn how to find it
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
