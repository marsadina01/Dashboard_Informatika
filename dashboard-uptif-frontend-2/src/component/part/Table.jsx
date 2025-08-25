import Icon from "./Icon";

export default function Table({
  data,
  onToggle = () => {},
  onCancel = () => {},
  onDelete = () => {},
  onFailed = () => {},
  onDetail = () => {},
  onEdit = () => {},
  onEditQuotation = () => {},
  onEditDone = () => {},
  onAdd = () => {},
  onApprove = () => {},
  onReject = () => {},
  onSent = () => {},
  onSentSubmit = () => {},
  onSentProgress = () => {},
  onSentDone = () => {},
  onSentRevision = () => {},
  onSentEvaluation = () => {},
  onSentOKDev = () => {},
  onSentOKQa = () => {},
  onPO = () => {},
  onProgress = () => {},
  onUpload = () => {},
  onFinal = () => {},
  onFinish = () => {},
}) {
  let colPosition;
  let colCount = 0;

  function generateActionButton(columnName, value, key, id, status) {
    if (columnName !== "Aksi") {
      return typeof value === 'string' ? value.toUpperCase() : value;
    }

    const listButton = value.map((action) => {
      switch (action) {
        case "Toggle": {
          if (status === "Aktif") {
            return (
              <Icon
                key={key + action}
                name="toggle-on"
                type="Bold"
                cssClass="btn px-1 py-0 text-primary"
                title="Nonaktifkan"
                onClick={() => onToggle(id)}
              />
            );
          } else if (status === "Tidak Aktif") {
            return (
              <Icon
                key={key + action}
                name="toggle-off"
                type="Bold"
                cssClass="btn px-1 py-0 text-secondary"
                title="Aktifkan"
                onClick={() => onToggle(id)}
              />
            );
          }
        }
        case "Cancel":
          return (
            <Icon
              key={key + action}
              name="delete-document"
              type="Bold"
              cssClass="btn px-1 py-0 text-danger"
              title="Batalkan"
              onClick={() => onCancel(id)}
            />
          );
        case "Delete":
          return (
            <Icon
              key={key + action}
              name="trash"
              type="Bold"
              cssClass="btn px-1 py-0 text-danger"
              title="Hapus"
              onClick={() => onDelete(id)}
            />
          );
        case "Failed":
          return (
            <Icon
              key={key + action}
              name="trash"
              type="Bold"
              cssClass="btn px-1 py-0 text-danger"
              title="Failed"
              onClick={() => onFailed(id)}
            />
          )  
        case "Detail":
          return (
            <Icon
              key={key + action}
              name="overview"
              type="Bold"
              cssClass="btn px-1 py-0 text-secondary"
              title="Lihat Detail"
              onClick={() => onDetail("detail", id)}
            />
          );
        case "Edit":
          return (
            <Icon
              key={key + action}
              name="edit"
              type="Bold"
              cssClass="btn px-1 py-0 text-primary"
              title="Ubah"
              onClick={() => onEdit("edit", id)}
            />
          );
        case "DtDetail":
          return (
            <Icon
              key={key + action}
              name="overview"
              type="Bold"
              cssClass="btn px-1 py-0 text-secondary"
              title="Lihat Detail"
              onClick={() => onDetail("dtDetail", id)}
            />
          );
        case "EditDetail":
          return (
            <Icon
              key={key + action}
              name="edit"
              type="Bold"
              cssClass="btn px-1 py-0 text-primary"
              title="Ubah"
              onClick={() => onEdit("editDetail", id)}
            />
          );
        case "AddDetail":
          return (
            <Icon
              key={key + action}
              name="square-plus"
              type="Bold"
              cssClass="btn px-1 py-0 text-primary"
              title="Tambah Detail"
              onClick={() => onAdd("addDetail", id)}
            />
          );
        case "EditQuotation":
          return (
            <Icon
              key={key + action}
              name="edit"
              type="Bold"
              cssClass="btn px-1 py-0 text-primary"
              title="Ubah Quotation"
              onClick={() => onEditQuotation(id)}
            />
          );
        case "EditDone":
          return (
            <Icon
              key={key + action}
              name="edit"
              type="Bold"
              cssClass="btn px-1 py-0 text-primary"
              title="Ubah"
              onClick={() => onEditDone(id)}
            />
          );
        case "Approve":
          return (
            <Icon
              key={key + action}
              name="check"
              type="Bold"
              cssClass="btn px-1 py-0 text-success"
              title="Setujui Pengajuan"
              onClick={onApprove}
            />
          );
        case "Reject":
          return (
            <Icon
              key={key + action}
              name="cross"
              type="Bold"
              cssClass="btn px-1 py-0 text-danger"
              title="Tolak Pengajuan"
              onClick={onReject}
            />
          );
        case "Sent":
          return (
            <Icon
              key={key + action}
              name="paper-plane"
              type="Bold"
              cssClass="btn px-1 py-0 text-primary"
              title="Quotation"
              onClick={() => onSent(id)}
            />
          );
        case "SentSubmit":
          return (
            <Icon
              key={key + action}
              name="paper-plane"
              type="Bold"
              cssClass="btn px-1 py-0 text-primary"
              title="Submit"
              onClick={() => onSentSubmit(id)}
            />
          );
          case "SentProgress":
            return (
              <Icon
                key={key + action}
                name="paper-plane"
                type="Bold"
                cssClass="btn px-1 py-0 text-primary"
                title="In Progress"
                onClick={() => onSentProgress(id)}
              />
            );
          case "SentDone":
            return (
              <Icon
                key={key + action}
                name="clipboard-check"
                type="Bold"
                cssClass="btn px-1 py-0 text-primary"
                title="Done Testing"
                onClick={() => onSentDone(id)}
              />
            );
          case "SentOKDev":
            return (
              <Icon
                key={key + action}
                name="paper-plane"
                type="Bold"
                cssClass="btn px-1 py-0 text-primary"
                title="OK Dev"
                onClick={() => onSentOKDev(id)}
              />
            );
          case "SentOKQa":
            return (
              <Icon
                key={key + action}
                name="paper-plane"
                type="Bold"
                cssClass="btn px-1 py-0 text-primary"
                title="OK QA"
                onClick={() => onSentOKQa(id)}
              />
            );
        case "PO":
          return (
            <Icon
              key={key + action}
              name="paper-plane"
              type="Bold"
              cssClass="btn px-1 py-0 text-primary"
              title="Purchase Order"
              onClick={() => onPO(id)}
            />
          );  
        case "On Progress":
          return (
            <Icon
              key={key + action}
              name="paper-plane"
              type="Bold"
              cssClass="btn px-1 py-0 text-primary"
              title="On Progress"
              onClick={() => onProgress(id)}
            />
          );   
        case "SentRevision":
          return (
            <Icon
              key={key + action}
              name="paper-plane"
              type="Bold"
              cssClass="btn px-1 py-0 text-primary"
              title="Submit Revision"
              onClick={() => onSentRevision(id)}
            />
          ); 
          case "SentEvaluation":
          return (
            <Icon
              key={key + action}
              name="paper-plane"
              type="Bold"
              cssClass="btn px-1 py-0 text-primary"
              title="Evaluation"
              onClick={() => onSentEvaluation(id)}
            />
          );     
        case "Upload":
          return (
            <Icon
              key={key + action}
              name="file-upload"
              type="Bold"
              cssClass="btn px-1 py-0 text-primary"
              title="Unggah Berkas"
              onClick={() => onUpload(id)}
            />
          );
        case "Final":
          return (
            <Icon
              key={key + action}
              name="gavel"
              type="Bold"
              cssClass="btn px-1 py-0 text-primary"
              title="Done"
              onClick={() => onFinal(id)}
            />
          );
        case "Finish":
          return (
            <Icon
              key={key + action}
              name="gavel"
              type="Bold"
              cssClass="btn px-1 py-0 text-primary"
              title="Finish"
              onClick={() => onFinish(id)}
            />
          );
        default:
          return null;
      }
    });

    return listButton;
  }

  return (
    <div className="flex-fill">
      <table className="table table-hover table-striped table table-light border">
        <thead>
          <tr>
            {Object.keys(data[0]).map((value, index) => {
              if (
                value !== "Key" &&
                value !== "Count" &&
                value !== "Alignment"
              ) {
                colCount++;
                return (
                  <th key={"Header" + index} className="text">
                    {value.toUpperCase()}
                  </th>
                );
              }
            })}
          </tr>
        </thead>
        <tbody>
          {data[0].Count !== 0 &&
            data.map((value, rowIndex) => {
              colPosition = -1;
              return (
                <tr
                  key={value["Key"]}
                  className={
                    value["Status"] && value["Status"] === "Draft"
                      ? "fw-bold"
                      : undefined
                  }
                >
                  {Object.keys(value).map((column, colIndex) => {
                    if (
                      column !== "Key" &&
                      column !== "Count" &&
                      column !== "Alignment"
                    ) {
                      colPosition++;
                      return (
                        <td
                          key={rowIndex + "" + colIndex}
                          style={{
                            textAlign: value["Alignment"][colPosition],
                          }}
                        >
                          {typeof value[column] === 'string'
                            ? generateActionButton(
                                column,
                                value[column].toUpperCase(),
                                "Action" + rowIndex + colIndex,
                                value["Key"],
                                value["Status"]
                              )
                            : generateActionButton(
                                column,
                                value[column],
                                "Action" + rowIndex + colIndex,
                                value["Key"],
                                value["Status"]
                              )}
                        </td>
                      );
                    }
                  })}
                </tr>
              );
            })}
          {data[0].Count === 0 && (
            <tr>
              <td colSpan={colCount}>Tidak ada data.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
