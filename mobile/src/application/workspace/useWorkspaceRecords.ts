import { useCallback, useEffect, useRef, useState } from 'react';
import { parseDate } from '../../domain/formatters';
import type { Role } from '../../domain/profiles';
import type { Patient, Records } from '../../domain/types';
import { message, type FailureHandler } from '../../hooks/useOperation';
import type { Api } from '../../services/api';

const emptyRecords: Records = { receitas: [], pacientes: [], medicamentos: [], retiradas: [] };

export function useWorkspaceRecords(api: Api, role: Role, onError: FailureHandler) {
  const [data, setData] = useState(emptyRecords);
  const [loaded, setLoaded] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const generation = useRef(0);

  const reload = useCallback(async () => {
    const request = ++generation.current;
    setBusy(true);
    setError('');
    try {
      const [receitas, medicamentos, retiradas, pacientes] = await Promise.all([
        api.list('receitas'), api.list('medicamentos'), api.list('retiradas'),
        role === 'medico' ? api.list('pacientes') : Promise.resolve([]),
      ]);
      if (request !== generation.current) return;
      setData({
        receitas: [...receitas].sort((a, b) => +parseDate(b.data_emissao) - +parseDate(a.data_emissao)),
        medicamentos, retiradas, pacientes,
      });
      setLoaded(true);
    } catch (error) {
      if (request !== generation.current) return;
      onError(error);
      setError(message(error));
    } finally {
      if (request === generation.current) setBusy(false);
    }
  }, [api, role, onError]);

  useEffect(() => {
    void reload();
    return () => { generation.current++; };
  }, [reload]);

  function updatePatient(patient: Patient) {
    setData(current => ({
      ...current,
      pacientes: current.pacientes.some(item => item.id === patient.id)
        ? current.pacientes.map(item => item.id === patient.id ? patient : item)
        : [...current.pacientes, patient],
    }));
  }

  return { data, loaded, busy, error, reload, updatePatient };
}
