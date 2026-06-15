import React, { useEffect, useState } from 'react';
import API from '../api';

const LabDiaryForm = () => {

  const [callsheets, setCallsheets] = useState([]);
  const [systems, setSystems] = useState([]);
  const [subsystems, setSubsystems] = useState([]);
  const [pius, setPius] = useState([]);
  const [unitsCards, setUnitsCards] = useState([]);
  const [components, setComponents] = useState([]);
  const [parameters, setParameters] = useState([]);
  const [failureClassifications, setFailureClassifications] = useState([]);
  const [reliabilityCategories, setReliabilityCategories] = useState([]);
  const [engineers, setEngineers] = useState([]);

  const [formData, setFormData] = useState({
    callsheet_id: '',
    system_id: '',
    subsystem_id: '',
    piu_id: '',
    unit_card_id: '',
    component_id: '',
    failure_description: '',
    investigation: '',
    solution: '',
    failure_classification_id: '',
    reliability_category_id: '',
    engineer_id: '',
    engineer_remark: ''
  });

  const [parameterValues, setParameterValues] = useState([]);
  const [investigationImages, setInvestigationImages] = useState([]);
  const [solutionImages, setSolutionImages] = useState([]);

  const [showOther, setShowOther] = useState({
    system: false,
    subsystem: false,
    piu: false,
    unit: false,
    component: false
  });

  const [otherData, setOtherData] = useState({
    system_name: '',
    system_code: '',

    subsystem_name: '',
    subsystem_code: '',

    piu_name: '',
    piu_code: '',

    unit_name: '',
    unit_code: '',
    unit_type: 'UNIT',

    component_name: '',
    component_code: ''
  });

  useEffect(() => {

    loadCallsheets();

    loadSystems();

    loadFailureClassifications();
    loadReliabilityCategories();
    loadEngineers();

  }, []);

  // ================= LOAD DATA =================

  const loadCallsheets = async () => {
  try {
    const res = await API.get('/callsheets');

    if (res.data.success) {
      setCallsheets(res.data.data);
    } else {
      setCallsheets([]);
    }

  } catch (error) {
    console.error(error);
    setCallsheets([]);
  }
};
  const loadSystems = async () => {

    try {

      const res = await API.get('/hierarchy/systems');

      setSystems(res.data);

    } catch (error) {

      console.error(error);

    }

  };

  const loadFailureClassifications = async () => {

    try {

      const res = await API.get(
        '/failure-classifications'
      );

      setFailureClassifications(res.data);

    } catch (error) {

      console.error(error);

    }

  };

  const loadReliabilityCategories = async () => {

    try {

      const res = await API.get(
        '/reliability-categories'
      );

      setReliabilityCategories(res.data);

    } catch (error) {

      console.error(error);

    }

  };

  const loadEngineers = async () => {

    try {

      const res = await API.get('/engineers');

      setEngineers(res.data);

    } catch (error) {

      console.error(error);

    }

  };

  const loadSubsystems = async (systemId) => {

    try {

      const res = await API.get(
        `/hierarchy/subsystems/${systemId}`
      );

      setSubsystems(res.data);

    } catch (error) {

      console.error(error);

    }

  };

  const loadPiusBySystem = async (systemId) => {

    try {

      const res = await API.get(
        `/hierarchy/pius/system/${systemId}`
      );

      setPius(res.data);

    } catch (error) {

      console.error(error);

    }

  };

  const loadPiusBySubsystem = async (subsystemId) => {

    try {

      const res = await API.get(
        `/hierarchy/pius/subsystem/${subsystemId}`
      );

      setPius(res.data);

    } catch (error) {

      console.error(error);

    }

  };

  const loadUnitsCards = async (piuId) => {

    try {

      const res = await API.get(
        `/hierarchy/units-cards/${piuId}`
      );

      setUnitsCards(res.data);

    } catch (error) {

      console.error(error);

    }

  };

  const loadComponents = async (unitCardId) => {

    try {

      const res = await API.get(
        `/hierarchy/components/${unitCardId}`
      );

      setComponents(res.data);

    } catch (error) {

      console.error(error);

    }

  };

  const loadParameters = async (componentId) => {

    try {

      const res = await API.get(
        `/hierarchy/parameters/${componentId}`
      );

      setParameters(res.data);

      const initialValues = res.data.map(param => ({
        parameter_id: param.id,
        parameter_name: param.parameter_name,
        value: ''
      }));

      setParameterValues(initialValues);

    } catch (error) {

      console.error(error);

    }

  };

  // ================= HANDLE CHANGE =================

  const handleChange = async (e) => {

    const { name, value } = e.target;

    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // SYSTEM

    if (name === 'system_id') {

      if (value === 'OTHER') {

        setShowOther(prev => ({
          ...prev,
          system: true
        }));

        return;
      }

      setShowOther(prev => ({
        ...prev,
        system: false
      }));

      await loadSubsystems(value);

      await loadPiusBySystem(value);
    }

    // SUBSYSTEM

    if (name === 'subsystem_id') {

      if (value === 'OTHER') {

        setShowOther(prev => ({
          ...prev,
          subsystem: true
        }));

        return;
      }

      setShowOther(prev => ({
        ...prev,
        subsystem: false
      }));

      if (value) {

        await loadPiusBySubsystem(value);

      }

    }

    // PIU

    if (name === 'piu_id') {

      if (value === 'OTHER') {

        setShowOther(prev => ({
          ...prev,
          piu: true
        }));

        return;
      }

      setShowOther(prev => ({
        ...prev,
        piu: false
      }));

      await loadUnitsCards(value);

    }

    // UNIT/CARD

    if (name === 'unit_card_id') {

      if (value === 'OTHER') {

        setShowOther(prev => ({
          ...prev,
          unit: true
        }));

        return;
      }

      setShowOther(prev => ({
        ...prev,
        unit: false
      }));

      await loadComponents(value);

    }

    // COMPONENT

    if (name === 'component_id') {

      if (value === 'OTHER') {

        setShowOther(prev => ({
          ...prev,
          component: true
        }));

        return;
      }

      setShowOther(prev => ({
        ...prev,
        component: false
      }));

      await loadParameters(value);

    }

  };

  // ================= OTHER FIELD CHANGE =================

  const handleOtherChange = (e) => {

    const { name, value } = e.target;

    setOtherData(prev => ({
      ...prev,
      [name]: value
    }));

  };

  // ================= PARAMETER VALUES =================

  const handleParameterChange = (index, value) => {

    const updated = [...parameterValues];

    updated[index].value = value;

    setParameterValues(updated);

  };

  const handleInvestigationFiles = (e) => {
    setInvestigationImages(Array.from(e.target.files || []));
  };

  const handleSolutionFiles = (e) => {
    setSolutionImages(Array.from(e.target.files || []));
  };

  // ================= SUBMIT =================

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const payload = new FormData();

      Object.entries(formData).forEach(([key, value]) => {
        payload.append(key, value);
      });

      payload.append(
        'otherData',
        JSON.stringify(otherData)
      );

      payload.append(
        'component_values',
        JSON.stringify(parameterValues)
      );

      investigationImages.forEach((file) => {
        payload.append('investigation_images', file);
      });

      solutionImages.forEach((file) => {
        payload.append('solution_images', file);
      });

      await API.post('/lab-diary', payload);

      alert('Lab Diary Saved Successfully');

    } catch (error) {

      console.error(error);

      alert('Error Saving Lab Diary');

    }

  };

  return (

    <div className="w-full">

      <div className="mx-auto w-full max-w-5xl">

        {/* Header */}
        <div className="mb-8">
          <div className="inline-block mb-4">
            <div className="w-11 h-11 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center shadow-md">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
          </div>
          <h1 className="text-3xl font-semibold text-slate-900 tracking-tight sm:text-4xl">GMRT Lab Diary</h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
            Document equipment failures, investigations, and solutions with structured evidence and reliability context.
          </p>
        </div>

        {/* Form Container */}
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-lg ring-1 ring-slate-200/70 p-8">

          {/* CALLSHEET */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-slate-900 mb-2">
              Callsheet
            </label>
            <select
              name="callsheet_id"
              value={formData.callsheet_id}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-white border border-slate-200 rounded-lg text-slate-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition appearance-none cursor-pointer hover:border-slate-300"
            >
              <option value="">Select Callsheet</option>
              {callsheets.map(item => (
                <option key={item.id} value={item.id}>
                  {item.callsheet_code}
                </option>
              ))}
            </select>
          </div>

          {/* Hierarchy Section */}
          <div className="mb-8 pb-8 border-b border-slate-200">
            <h2 className="text-lg font-semibold text-slate-900 mb-6 flex items-center gap-2">
              <div className="w-1 h-6 bg-blue-600 rounded-full"></div>
              System Hierarchy
            </h2>

            {/* SYSTEM */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-slate-900 mb-2">
                System
              </label>
              <select
                name="system_id"
                value={formData.system_id}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-white border border-slate-200 rounded-lg text-slate-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition appearance-none cursor-pointer hover:border-slate-300"
              >
                <option value="">Select System</option>
                {systems.map(item => (
                  <option key={item.id} value={item.id}>
                    {item.name} ({item.code})
                  </option>
                ))}
                <option value="OTHER">Other</option>
              </select>
            </div>

            {showOther.system && (
              <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <input
                  type="text"
                  name="system_name"
                  placeholder="Enter System Name"
                  value={otherData.system_name}
                  onChange={handleOtherChange}
                  className="w-full px-4 py-3 mb-3 bg-white border border-slate-200 rounded-lg text-slate-900 placeholder-slate-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                />
                <input
                  type="text"
                  name="system_code"
                  placeholder="Enter System Code"
                  value={otherData.system_code}
                  onChange={handleOtherChange}
                  className="w-full px-4 py-3 bg-white border border-slate-200 rounded-lg text-slate-900 placeholder-slate-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                />
              </div>
            )}

            {/* SUBSYSTEM */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-slate-900 mb-2">
                Subsystem <span className="font-normal text-slate-500">(Optional)</span>
              </label>
              <select
                name="subsystem_id"
                value={formData.subsystem_id}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-white border border-slate-200 rounded-lg text-slate-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition appearance-none cursor-pointer hover:border-slate-300"
              >
                <option value="">Select Subsystem</option>
                {subsystems.map(item => (
                  <option key={item.id} value={item.id}>
                    {item.name} ({item.code})
                  </option>
                ))}
                <option value="OTHER">Other</option>
              </select>
            </div>

            {showOther.subsystem && (
              <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <input
                  type="text"
                  name="subsystem_name"
                  placeholder="Enter Subsystem Name"
                  value={otherData.subsystem_name}
                  onChange={handleOtherChange}
                  className="w-full px-4 py-3 mb-3 bg-white border border-slate-200 rounded-lg text-slate-900 placeholder-slate-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                />
                <input
                  type="text"
                  name="subsystem_code"
                  placeholder="Enter Subsystem Code"
                  value={otherData.subsystem_code}
                  onChange={handleOtherChange}
                  className="w-full px-4 py-3 bg-white border border-slate-200 rounded-lg text-slate-900 placeholder-slate-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                />
              </div>
            )}

            {/* PIU */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-slate-900 mb-2">
                PIU <span className="font-normal text-slate-500">(Optional)</span>
              </label>
              <select
                name="piu_id"
                value={formData.piu_id}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-white border border-slate-200 rounded-lg text-slate-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition appearance-none cursor-pointer hover:border-slate-300"
              >
                <option value="">Select PIU</option>
                {pius.map(item => (
                  <option key={item.id} value={item.id}>
                    {item.name} ({item.code})
                  </option>
                ))}
                <option value="OTHER">Other</option>
              </select>
            </div>

            {showOther.piu && (
              <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <input
                  type="text"
                  name="piu_name"
                  placeholder="Enter PIU Name"
                  value={otherData.piu_name}
                  onChange={handleOtherChange}
                  className="w-full px-4 py-3 mb-3 bg-white border border-slate-200 rounded-lg text-slate-900 placeholder-slate-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                />
                <input
                  type="text"
                  name="piu_code"
                  placeholder="Enter PIU Code"
                  value={otherData.piu_code}
                  onChange={handleOtherChange}
                  className="w-full px-4 py-3 bg-white border border-slate-200 rounded-lg text-slate-900 placeholder-slate-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                />
              </div>
            )}

            {/* UNIT/CARD */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-slate-900 mb-2">
                Unit / Card
              </label>
              <select
                name="unit_card_id"
                value={formData.unit_card_id}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-white border border-slate-200 rounded-lg text-slate-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition appearance-none cursor-pointer hover:border-slate-300"
              >
                <option value="">Select Unit/Card</option>
                {unitsCards.map(item => (
                  <option key={item.id} value={item.id}>
                    {item.name} ({item.code}) [{item.type}]
                  </option>
                ))}
                <option value="OTHER">Other</option>
              </select>
            </div>

            {showOther.unit && (
              <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <select
                  name="unit_type"
                  value={otherData.unit_type}
                  onChange={handleOtherChange}
                  className="w-full px-4 py-3 mb-3 bg-white border border-slate-200 rounded-lg text-slate-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition appearance-none cursor-pointer"
                >
                  <option value="UNIT">UNIT</option>
                  <option value="CARD">CARD</option>
                </select>
                <input
                  type="text"
                  name="unit_name"
                  placeholder="Enter Unit/Card Name"
                  value={otherData.unit_name}
                  onChange={handleOtherChange}
                  className="w-full px-4 py-3 mb-3 bg-white border border-slate-200 rounded-lg text-slate-900 placeholder-slate-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                />
                <input
                  type="text"
                  name="unit_code"
                  placeholder="Enter Unit/Card Code"
                  value={otherData.unit_code}
                  onChange={handleOtherChange}
                  className="w-full px-4 py-3 bg-white border border-slate-200 rounded-lg text-slate-900 placeholder-slate-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                />
              </div>
            )}

            {/* COMPONENT */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-slate-900 mb-2">
                Component / Accessory
              </label>
              <select
                name="component_id"
                value={formData.component_id}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-white border border-slate-200 rounded-lg text-slate-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition appearance-none cursor-pointer hover:border-slate-300"
              >
                <option value="">Select Component</option>
                {components.map(item => (
                  <option key={item.id} value={item.id}>
                    {item.name} ({item.code})
                  </option>
                ))}
                <option value="OTHER">Other</option>
              </select>
            </div>

            {showOther.component && (
              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <input
                  type="text"
                  name="component_name"
                  placeholder="Enter Component Name"
                  value={otherData.component_name}
                  onChange={handleOtherChange}
                  className="w-full px-4 py-3 mb-3 bg-white border border-slate-200 rounded-lg text-slate-900 placeholder-slate-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                />
                <input
                  type="text"
                  name="component_code"
                  placeholder="Enter Component Code"
                  value={otherData.component_code}
                  onChange={handleOtherChange}
                  className="w-full px-4 py-3 bg-white border border-slate-200 rounded-lg text-slate-900 placeholder-slate-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                />
              </div>
            )}
          </div>

          {/* PARAMETERS */}
          {parameters.length > 0 && (
            <div className="mb-8 pb-8 border-b border-slate-200">
              <h2 className="text-lg font-semibold text-slate-900 mb-6 flex items-center gap-2">
                <div className="w-1 h-6 bg-amber-500 rounded-full"></div>
                Component Parameters
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {parameterValues.map((param, index) => (
                  <div key={param.parameter_id} className="flex flex-col">
                    <label className="text-sm font-medium text-slate-700 mb-2">
                      {param.parameter_name}
                    </label>
                    <input
                      type="text"
                      placeholder={`Enter ${param.parameter_name}`}
                      value={param.value}
                      onChange={(e) =>
                        handleParameterChange(index, e.target.value)
                      }
                      className="px-4 py-3 bg-white border border-slate-200 rounded-lg text-slate-900 placeholder-slate-500 focus:ring-2 focus:ring-amber-500 focus:border-transparent transition"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* FAILURE DESCRIPTION */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-slate-900 mb-2">
              Failure Description
            </label>
            <textarea
              name="failure_description"
              value={formData.failure_description}
              onChange={handleChange}
              placeholder="Describe the failure in detail"
              rows="4"
              className="w-full px-4 py-3 bg-white border border-slate-200 rounded-lg text-slate-900 placeholder-slate-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition resize-none"
            />
          </div>

          {/* INVESTIGATION */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-slate-900 mb-2">
              Investigation
            </label>
            <textarea
              name="investigation"
              value={formData.investigation}
              onChange={handleChange}
              placeholder="Document your investigation details"
              rows="4"
              className="w-full px-4 py-3 bg-white border border-slate-200 rounded-lg text-slate-900 placeholder-slate-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition resize-none"
            />
            <input
              type="file"
              accept=".jpg,.jpeg,.png,.pdf"
              multiple
              onChange={handleInvestigationFiles}
              className="mt-3 w-full text-sm text-slate-600 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-slate-100 file:text-slate-700 hover:file:bg-slate-200"
            />
            <p className="mt-2 text-xs text-slate-500">
              Attach JPG, PNG, or PDF files for investigation.
            </p>
          </div>

          {/* SOLUTION */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-slate-900 mb-2">
              Solution
            </label>
            <textarea
              name="solution"
              value={formData.solution}
              onChange={handleChange}
              placeholder="Describe the solution provided"
              rows="4"
              className="w-full px-4 py-3 bg-white border border-slate-200 rounded-lg text-slate-900 placeholder-slate-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition resize-none"
            />
            <input
              type="file"
              accept=".jpg,.jpeg,.png,.pdf"
              multiple
              onChange={handleSolutionFiles}
              className="mt-3 w-full text-sm text-slate-600 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-slate-100 file:text-slate-700 hover:file:bg-slate-200"
            />
            <p className="mt-2 text-xs text-slate-500">
              Attach JPG, PNG, or PDF files for solution.
            </p>
          </div>

          {/* FAILURE CLASSIFICATION */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-slate-900 mb-2">
              Failure Classification
            </label>
            <select
              name="failure_classification_id"
              value={formData.failure_classification_id}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-white border border-slate-200 rounded-lg text-slate-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition appearance-none cursor-pointer hover:border-slate-300"
            >
              <option value="">Select Failure Classification</option>
              {failureClassifications.map(item => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
          </div>

          {/* RELIABILITY CATEGORY */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-slate-900 mb-2">
              Reliability / Severity Category
            </label>
            <select
              name="reliability_category_id"
              value={formData.reliability_category_id}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-white border border-slate-200 rounded-lg text-slate-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition appearance-none cursor-pointer hover:border-slate-300"
            >
              <option value="">Select Category</option>
              {reliabilityCategories.map(item => (
                <option key={item.id} value={item.id}>
                  {item.code} - {item.name}
                </option>
              ))}
            </select>
          </div>

          {/* ENGINEER */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-slate-900 mb-2">
              Engineer
            </label>
            <select
              name="engineer_id"
              value={formData.engineer_id}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-white border border-slate-200 rounded-lg text-slate-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition appearance-none cursor-pointer hover:border-slate-300"
            >
              <option value="">Select Engineer</option>
              {engineers.map(item => (
                <option key={item.id} value={item.id}>
                  {item.name} {item.employee_code ? `(${item.employee_code})` : ''}
                </option>
              ))}
            </select>
          </div>

          {/* ENGINEER REMARK */}
          <div className="mb-8">
            <label className="block text-sm font-semibold text-slate-900 mb-2">
              Engineer Remark
            </label>
            <textarea
              name="engineer_remark"
              value={formData.engineer_remark}
              onChange={handleChange}
              placeholder="Add any additional remarks"
              rows="3"
              className="w-full px-4 py-3 bg-white border border-slate-200 rounded-lg text-slate-900 placeholder-slate-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition resize-none"
            />
          </div>

          {/* SUBMIT */}
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 ease-in-out transform hover:scale-[1.02] active:scale-95 shadow-md hover:shadow-lg"
          >
            Save Lab Diary
          </button>

        </form>

      </div>

    </div>

  );

};

export default LabDiaryForm;