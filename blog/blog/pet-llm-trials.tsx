import type { ReactNode } from 'react';

export interface Trial {
  trial: number;
  seed: number;
  contextSize: number;
  temperature: number;
  frequencyPenalty: number;
  presencePenalty: number;
  repeatPenalty: number;
  minP: number;
  comment: string;
}

export const trialData: Trial[] = [
  { trial: 187, seed: 0, contextSize: 2048, temperature: 1.8833118219595364, frequencyPenalty: 2.3055297123410234, presencePenalty: 1.490520200584878, repeatPenalty: 0.7831641844564082, minP: 0.05, comment: "good" },
  { trial: 183, seed: 0, contextSize: 2048, temperature: 1.9604443514736345, frequencyPenalty: 1.7236074544269426, presencePenalty: 0.7375280022674281, repeatPenalty: 0.8474958097025505, minP: 0.05, comment: "good" },
  { trial: 177, seed: 0, contextSize: 2048, temperature: 2.2166852443729677, frequencyPenalty: 1.3003303705353784, presencePenalty: 1.1550525966716474, repeatPenalty: 2.1483214552656524, minP: 0.05, comment: "decent" },
  { trial: 179, seed: 0, contextSize: 2048, temperature: 1.9111276613240837, frequencyPenalty: 2.4500329837767674, presencePenalty: 0.42037076341613633, repeatPenalty: 1.0612204484652779, minP: 0.05, comment: "decent" },
  { trial: 184, seed: 1, contextSize: 2048, temperature: 1.561400735914138, frequencyPenalty: 2.2252659604536875, presencePenalty: 1.5998639766598526, repeatPenalty: 0.22185606073265218, minP: 0.05, comment: "made it crazy" },
];

function formatSigFigs(value: number, sigFigs: number): string {
  return value.toPrecision(sigFigs);
}

interface Column {
  key: keyof Trial;
  label: string;
  sigFigs?: number;
}
const sig_figs = 5;

const columns: Column[] = [
  { key: 'trial', label: 'Trial' },
  { key: 'seed', label: 'Seed' },
  { key: 'contextSize', label: 'Context Size' },
  { key: 'temperature', label: 'Temperature', sigFigs: sig_figs },
  { key: 'frequencyPenalty', label: 'Frequency Penalty', sigFigs: sig_figs },
  { key: 'presencePenalty', label: 'Presence Penalty', sigFigs: sig_figs },
  { key: 'repeatPenalty', label: 'Repeat Penalty', sigFigs: sig_figs },
  { key: 'minP', label: 'Min P' },
  { key: 'comment', label: 'Comment' },
];

export function TrialTable(): ReactNode {
  return (
    <table>
      <thead>
        <tr>
          {columns.map((col) => (
            <th key={String(col.key)}>{col.label}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {trialData.map((row) => (
          <tr key={row.trial}>
            {columns.map((col) => {
              const raw = row[col.key];
              const value = typeof raw === 'number' && col.sigFigs !== undefined
                ? formatSigFigs(raw, col.sigFigs)
                : String(raw);
              return <td key={String(col.key)}>{value}</td>;
            })}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
