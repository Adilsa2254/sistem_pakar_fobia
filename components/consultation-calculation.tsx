import {
  answerOptions,
  type ConsultationResult,
} from "@/lib/consultation";

function formatFactor(value: number) {
  return value.toLocaleString("id-ID", { maximumFractionDigits: 6 });
}

export function ConsultationCalculation({
  result,
}: {
  result: ConsultationResult;
}) {
  return (
    <details className="calculation-details">
      <summary>Rincian perhitungan {result.code}</summary>
      {result.contributions.length === 0 ? (
        <p className="calculation-empty">
          Rincian jawaban tidak tersedia untuk konsultasi sebelum penyimpanan
          jawaban diaktifkan.
        </p>
      ) : (
        <>
          <div className="calculation-formulas">
            <p>
              <strong>CF gejala</strong> = CF pakar × CF pengguna
            </p>
            <p>
              <strong>CF kombinasi baru</strong> = CF kombinasi sebelumnya +
              CF gejala × (1 − CF kombinasi sebelumnya)
            </p>
            <p>
              <strong>Persentase</strong> = CF akhir × 100%
            </p>
          </div>
          <div className="calculation-table-wrap">
            <table className="calculation-table">
              <thead>
                <tr>
                  <th>Gejala</th>
                  <th>CF pengguna</th>
                  <th>CF pakar</th>
                  <th>CF gejala</th>
                  <th>CF kombinasi setelah gejala</th>
                </tr>
              </thead>
              <tbody>
                {result.contributions.map((contribution) => (
                  <tr key={contribution.symptomCode}>
                    <td>
                      <strong>{contribution.symptomCode}</strong>
                      <small>{contribution.prompt}</small>
                    </td>
                    <td>
                      {answerOptions.find(
                        (option) => option.value === contribution.userWeight,
                      )?.label ?? "Tidak diketahui"}
                      <small>{formatFactor(contribution.userWeight)}</small>
                    </td>
                    <td>{formatFactor(contribution.expertWeight)}</td>
                    <td>
                      {formatFactor(contribution.expertWeight)} ×{" "}
                      {formatFactor(contribution.userWeight)} ={" "}
                      <strong>{formatFactor(contribution.symptomCf)}</strong>
                    </td>
                    <td>
                      {formatFactor(contribution.combinedBefore)} +{" "}
                      {formatFactor(contribution.symptomCf)} × (1 −{" "}
                      {formatFactor(contribution.combinedBefore)}) ={" "}
                      <strong>
                        {formatFactor(contribution.combinedAfter)}
                      </strong>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="calculation-final">
            CF akhir {formatFactor(result.percentage / 100)} × 100% ={" "}
            <strong>
              {result.percentage.toLocaleString("id-ID", {
                maximumFractionDigits: 2,
              })}
              %
            </strong>
          </p>
        </>
      )}
    </details>
  );
}
