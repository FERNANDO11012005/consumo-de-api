import { Route, Routes } from "react-router-dom";
import ListPage from "./pages/List.jsx";
import DetailPage from "./pages/Detail.jsx";
import EditPage from "./pages/Edit.jsx";
import NotFoundPage from "./pages/NotFound.jsx";
import Layout from "./components/Layout.jsx";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<ListPage />} />
        <Route path="objects/:id" element={<DetailPage />} />
        <Route path="create" element={<EditPage />} />
        <Route path="edit/:id" element={<EditPage />} />
      </Route>
      <Route path="*" element={<Layout />}>
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
