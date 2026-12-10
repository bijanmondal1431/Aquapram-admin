import { DataGrid, GridPaginationModel } from "@mui/x-data-grid";
import { useState } from "react";

export default function CustomTable({
  rows,
  totalRowCount = rows.length,
  columns,
  rowHeight,
  onPaginationChange,
}) {
  const [paginationModel, setPaginationModel] = useState({
    page: 0,
    pageSize: 10,
  });
  return (
    <div style={{ height: "100%", width: "100%" }}>
      <DataGrid
        rows={rows}
        columns={columns}
        getRowId={(row) => row._id}
        paginationMode="server"
        paginationModel={paginationModel}
        rowCount={totalRowCount}
        initialState={{
          pagination: {
            paginationModel: { page: 0, pageSize: 5 },
          },
        }}
        onPaginationModelChange={(model) => {
          setPaginationModel(model);
          if (onPaginationChange) {
            onPaginationChange(model);
          }
          console.log("Current Page:", model);
          console.log("Page Size:", model.pageSize);
        }}
        pageSizeOptions={[10, 25, 100]}
        checkboxSelection={false}
        rowHeight={rowHeight}
        sx={{
          cursor: "pointer",
          "&.MuiDataGrid-root .MuiDataGrid-cell:focus-within": {
            outline: "none !important",
          },
        }}
      />
    </div>
  );
}
