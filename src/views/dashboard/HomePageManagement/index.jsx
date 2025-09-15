


// import React, { useEffect, useState } from 'react';
// import axios from 'axios';
// import {
//   Box, Typography, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
//   Button, Dialog, DialogTitle, DialogContent, DialogActions, TextField,
//   IconButton, CircularProgress, Stack
// } from '@mui/material';
// // import { Add, Edit, Delete, Visibility } from '@mui/icons-icons-material';
// import { Add, Edit, Delete, Visibility } from "@mui/icons-material";


// const defaultForm = {
//   pageName: 'Home',
//   heading: '',
//   subheading: '',
//   backgroundImage: [], // multiple
// };

// export default function HomePageManagement() {
//   const [pages, setPages] = useState([]);
//   const [loading, setLoading] = useState(false);

//   const [open, setOpen] = useState(false); // Add/Edit dialog
//   const [form, setForm] = useState(defaultForm);
//   const [editId, setEditId] = useState(null);

//   const [deleteId, setDeleteId] = useState(null);
//   const [deleteDialog, setDeleteDialog] = useState(false);

//   const [preview, setPreview] = useState([]);

//   const [viewDialog, setViewDialog] = useState(false); // View dialog
//   const [viewPage, setViewPage] = useState(null);

//   // Fetch all home pages
//   const fetchPages = async () => {
//     setLoading(true);
//     try {
//       const res = await axios.get('http://localhost:5000/api/home-pages');
//       setPages(res.data);
//     } catch (e) {
//       console.error('Fetch error:', e);
//       setPages([]);
//     }
//     setLoading(false);
//   };

//   useEffect(() => {
//     fetchPages();
//   }, []);

//   // Open Add/Edit form
//   const handleOpen = (page = defaultForm) => {
//     if (page && page._id) {
//       setForm({
//         pageName: page.pageName || 'Home',
//         heading: page.heading || '',
//         subheading: page.subheading || '',
//         backgroundImage: [],
//       });
//       setPreview(
//         page.backgroundImage
//           ? page.backgroundImage.map(img => `http://localhost:5000/${img.replace(/\\/g, '/')}`)
//           : []
//       );
//       setEditId(page._id);
//     } else {
//       setForm(defaultForm);
//       setPreview([]);
//       setEditId(null);
//     }
//     setOpen(true);
//   };

//   const handleClose = () => {
//     setForm(defaultForm);
//     setEditId(null);
//     setOpen(false);
//     setPreview([]);
//   };

//   const handleChange = (e) => {
//     const { name, value, type, files } = e.target;
//     if (type === 'file') {
//       const fileArray = Array.from(files).slice(0, 4); // max 4 files
//       setForm({ ...form, [name]: fileArray });
//       setPreview(fileArray.map(file => URL.createObjectURL(file)));
//     } else {
//       setForm({ ...form, [name]: value });
//     }
//   };

//   const handleSave = async (e) => {
//     e.preventDefault();
//     try {
//       const formData = new FormData();
//       formData.append('pageName', form.pageName);
//       formData.append('heading', form.heading);
//       formData.append('subheading', form.subheading);

//       if (form.backgroundImage.length > 0) {
//         form.backgroundImage.forEach(file => {
//           formData.append('backgroundImage', file);
//         });
//       }

//       if (editId) {
//         await axios.put(`http://localhost:5000/api/home-page/${editId}`, formData, {
//           headers: { 'Content-Type': 'multipart/form-data' }
//         });
//       } else {
//         await axios.post('http://localhost:5000/api/home-page', formData, {
//           headers: { 'Content-Type': 'multipart/form-data' }
//         });
//       }
//       await fetchPages();
//       handleClose();
//     } catch (e) {
//       console.error('Error saving home page:', e, e.response?.data);
//       alert('Error saving home page');
//     }
//   };

//   const handleDelete = async () => {
//     try {
//       await axios.delete(`http://localhost:5000/api/home-page/${deleteId}`);
//       await fetchPages();
//       setDeleteDialog(false);
//       setDeleteId(null);
//     } catch (e) {
//       alert('Error deleting home page');
//     }
//   };

//   // View Page
//   const handleView = (page) => {
//     setViewPage(page);
//     setViewDialog(true);
//   };

//   return (
//     <Box sx={{ p: 4, maxWidth: '1200px', mx: 'auto', bgcolor: '#fafafa', minHeight: '100vh' }}>
//       <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
//         <Typography variant="h4" fontWeight="bold">Home Page Management</Typography>
//         <Button variant="contained" startIcon={<Add />} onClick={() => handleOpen()}>
//           Add Home Page
//         </Button>
//       </Stack>

//       {loading ? (
//         <Box display="flex" justifyContent="center" alignItems="center" minHeight="200px">
//           <CircularProgress />
//         </Box>
//       ) : (
//         <Paper elevation={3} sx={{ p: 2, borderRadius: 2 }}>
//           <TableContainer>
//             <Table stickyHeader>
//               <TableHead>
//                 <TableRow>
//                   <TableCell>Heading</TableCell>
//                   <TableCell>Subheading</TableCell>
//                   <TableCell>Background Images</TableCell>
//                   <TableCell align="center">Actions</TableCell>
//                 </TableRow>
//               </TableHead>
//               <TableBody>
//                 {pages.length === 0 ? (
//                   <TableRow>
//                     <TableCell colSpan={4} align="center">No home page found.</TableCell>
//                   </TableRow>
//                 ) : pages.map((row) => (
//                   <TableRow key={row._id} hover>
//                     <TableCell>{row.heading}</TableCell>
//                     <TableCell>{row.subheading}</TableCell>
//                     <TableCell>
//                       {row.backgroundImage?.map((img, idx) => (
//                         <img
//                           key={idx}
//                           src={`http://localhost:5000/${img.replace(/\\/g, '/')}`}
//                           alt="bg"
//                           style={{ width: 80, height: 40, objectFit: 'cover', borderRadius: 4, border: '1px solid #eee', marginRight: 6 }}
//                         />
//                       ))}
//                     </TableCell>
//                     <TableCell align="center">
//                       <IconButton color="primary" onClick={() => handleOpen(row)}><Edit /></IconButton>
//                       <IconButton color="info" onClick={() => handleView(row)}><Visibility /></IconButton>
//                       <IconButton color="error" onClick={() => { setDeleteId(row._id); setDeleteDialog(true); }}><Delete /></IconButton>
//                     </TableCell>
//                   </TableRow>
//                 ))}
//               </TableBody>
//             </Table>
//           </TableContainer>
//         </Paper>
//       )}

//       {/* Add/Edit Dialog */}
//       <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
//         <DialogTitle>{editId ? 'Edit Home Page' : 'Add Home Page'}</DialogTitle>
//         <form onSubmit={handleSave} encType="multipart/form-data">
//           <DialogContent>
//             <Stack spacing={2}>
//               <TextField
//                 label="Heading"
//                 name="heading"
//                 value={form.heading}
//                 onChange={handleChange}
//                 fullWidth
//               />
//               <TextField
//                 label="Subheading"
//                 name="subheading"
//                 value={form.subheading}
//                 onChange={handleChange}
//                 fullWidth
//               />
//               <Box>
//                 <Button variant="outlined" component="label">
//                   Upload Background Images (max 4)
//                   <input type="file" name="backgroundImage" accept="image/*" multiple hidden onChange={handleChange} />
//                 </Button>
//                 {preview.length > 0 && (
//                   <Box mt={1} display="flex" gap={1}>
//                     {preview.map((src, idx) => (
//                       <img key={idx} src={src} alt="preview" style={{ width: 60, height: 30, objectFit: 'cover', borderRadius: 4, border: '1px solid #eee' }} />
//                     ))}
//                   </Box>
//                 )}
//               </Box>
//             </Stack>
//           </DialogContent>
//           <DialogActions>
//             <Button onClick={handleClose}>Cancel</Button>
//             <Button type="submit" variant="contained">{editId ? 'Update' : 'Add'}</Button>
//           </DialogActions>
//         </form>
//       </Dialog>

//       {/* View Dialog */}
//       <Dialog open={viewDialog} onClose={() => setViewDialog(false)} maxWidth="md" fullWidth>
//         <DialogTitle>View Home Page</DialogTitle>
//         <DialogContent dividers>
//           {viewPage && (
//             <Stack spacing={2}>
//               <Typography variant="h6">Heading: {viewPage.heading}</Typography>
//               <Typography variant="subtitle1">Subheading: {viewPage.subheading}</Typography>

//               <Box display="flex" flexWrap="wrap" gap={2} mt={2}>
//                 {viewPage.backgroundImage?.map((img, idx) => (
//                   <img
//                     key={idx}
//                     src={`http://localhost:5000/${img.replace(/\\/g, '/')}`}
//                     alt={`bg-${idx}`}
//                     style={{
//                       width: 200,
//                       height: 120,
//                       objectFit: 'cover',
//                       borderRadius: 6,
//                       border: '1px solid #ddd'
//                     }}
//                   />
//                 ))}
//               </Box>
//             </Stack>
//           )}
//         </DialogContent>
//         <DialogActions>
//           <Button onClick={() => setViewDialog(false)}>Close</Button>
//         </DialogActions>
//       </Dialog>

//       {/* Delete Confirmation */}
//       <Dialog open={deleteDialog} onClose={() => setDeleteDialog(false)}>
//         <DialogTitle>Delete Home Page</DialogTitle>
//         <DialogContent>
//           <Typography>Are you sure you want to delete this Home Page?</Typography>
//         </DialogContent>
//         <DialogActions>
//           <Button onClick={() => setDeleteDialog(false)}>Cancel</Button>
//           <Button onClick={handleDelete} color="error" variant="contained">Delete</Button>
//         </DialogActions>
//       </Dialog>
//     </Box>
//   );
// }


import React, { useEffect, useState } from 'react';
import {
  Box, Typography, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Button, Dialog, DialogTitle, DialogContent, DialogActions, TextField,
  IconButton, CircularProgress, Stack
} from '@mui/material';
import { Add, Edit, Delete, Visibility } from "@mui/icons-material";

// ✅ Import API service
  // adjust path if needed
import { homePageService } from '../../../api/homePage';


const defaultForm = {
  pageName: 'Home',
  heading: '',
  subheading: '',
  backgroundImage: [], // multiple images
};

export default function HomePageManagement() {
  const [pages, setPages] = useState([]);
  const [loading, setLoading] = useState(false);

  const [open, setOpen] = useState(false); // Add/Edit dialog
  const [form, setForm] = useState(defaultForm);
  const [editId, setEditId] = useState(null);

  const [deleteId, setDeleteId] = useState(null);
  const [deleteDialog, setDeleteDialog] = useState(false);

  const [preview, setPreview] = useState([]);
  const [viewDialog, setViewDialog] = useState(false); // View dialog
  const [viewPage, setViewPage] = useState(null);

  // ✅ Fetch all home pages
  const fetchPages = async () => {
    setLoading(true);
    try {
      const data = await homePageService.getAll();
      setPages(data);
    } catch (e) {
      console.error('Fetch error:', e);
      setPages([]);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchPages();
  }, []);

  // ✅ Open Add/Edit form
  const handleOpen = (page = defaultForm) => {
    if (page && page._id) {
      setForm({
        pageName: page.pageName || 'Home',
        heading: page.heading || '',
        subheading: page.subheading || '',
        backgroundImage: [],
      });
      setPreview(
        page.backgroundImage
          ? page.backgroundImage.map(img => `http://localhost:5000/${img.replace(/\\/g, '/')}`)
          : []
      );
      setEditId(page._id);
    } else {
      setForm(defaultForm);
      setPreview([]);
      setEditId(null);
    }
    setOpen(true);
  };

  const handleClose = () => {
    setForm(defaultForm);
    setEditId(null);
    setOpen(false);
    setPreview([]);
  };

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    if (type === 'file') {
      const fileArray = Array.from(files).slice(0, 4); // max 4 files
      setForm({ ...form, [name]: fileArray });
      setPreview(fileArray.map(file => URL.createObjectURL(file)));
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  // ✅ Save (Add / Update)
  const handleSave = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append('pageName', form.pageName);
      formData.append('heading', form.heading);
      formData.append('subheading', form.subheading);

      if (form.backgroundImage.length > 0) {
        form.backgroundImage.forEach(file => {
          formData.append('backgroundImage', file);
        });
      }

      if (editId) {
        await homePageService.update(editId, formData);
      } else {
        await homePageService.create(formData);
      }

      await fetchPages();
      handleClose();
    } catch (e) {
      console.error('Error saving home page:', e);
      alert('Error saving home page');
    }
  };

  // ✅ Delete
  const handleDelete = async () => {
    try {
      await homePageService.delete(deleteId);
      await fetchPages();
      setDeleteDialog(false);
      setDeleteId(null);
    } catch (e) {
      alert('Error deleting home page');
    }
  };

  // ✅ View Page
  const handleView = (page) => {
    setViewPage(page);
    setViewDialog(true);
  };

  return (
    <Box sx={{ p: 4, maxWidth: '1200px', mx: 'auto', bgcolor: '#fafafa', minHeight: '100vh' }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="h4" fontWeight="bold">Home Page Management</Typography>
        {/* <Button variant="contained" startIcon={<Add />} onClick={() => handleOpen()}>
          Add Home Page
        </Button> */}
      </Stack>

      {loading ? (
        <Box display="flex" justifyContent="center" alignItems="center" minHeight="200px">
          <CircularProgress />
        </Box>
      ) : (
        <Paper elevation={3} sx={{ p: 2, borderRadius: 2 }}>
          <TableContainer>
            <Table stickyHeader>
              <TableHead>
                <TableRow>
                  <TableCell>Heading</TableCell>
                  <TableCell>Subheading</TableCell>
                  <TableCell>Background Images</TableCell>
                  <TableCell align="center">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {pages.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={4} align="center">No home page found.</TableCell>
                  </TableRow>
                ) : pages.map((row) => (
                  <TableRow key={row._id} hover>
                    <TableCell>{row.heading}</TableCell>
                    <TableCell>{row.subheading}</TableCell>
                    <TableCell>
                      {row.backgroundImage?.map((img, idx) => (
                        <img
                          key={idx}
                          src={`http://localhost:5000/${img.replace(/\\/g, '/')}`}
                          alt="bg"
                          style={{ width: 80, height: 40, objectFit: 'cover', borderRadius: 4, border: '1px solid #eee', marginRight: 6 }}
                        />
                      ))}
                    </TableCell>
                    <TableCell align="center">
                      <IconButton color="primary" onClick={() => handleOpen(row)}><Edit /></IconButton>
                      <IconButton color="info" onClick={() => handleView(row)}><Visibility /></IconButton>
                      {/* <IconButton color="error" onClick={() => { setDeleteId(row._id); setDeleteDialog(true); }}><Delete /></IconButton> */}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      )}

      {/* Add/Edit Dialog */}
      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
        <DialogTitle>{editId ? 'Edit Home Page' : 'Add Home Page'}</DialogTitle>
        <form onSubmit={handleSave} encType="multipart/form-data">
          <DialogContent>
            <Stack spacing={2}>
              <TextField
                label="Heading"
                name="heading"
                value={form.heading}
                onChange={handleChange}
                fullWidth
              />
              <TextField
                label="Subheading"
                name="subheading"
                value={form.subheading}
                onChange={handleChange}
                fullWidth
              />
              <Box>
                <Button variant="outlined" component="label">
                  Upload Background Images (max 4)
                  <input type="file" name="backgroundImage" accept="image/*" multiple hidden onChange={handleChange} />
                </Button>
                {preview.length > 0 && (
                  <Box mt={1} display="flex" gap={1}>
                    {preview.map((src, idx) => (
                      <img key={idx} src={src} alt="preview" style={{ width: 60, height: 30, objectFit: 'cover', borderRadius: 4, border: '1px solid #eee' }} />
                    ))}
                  </Box>
                )}
              </Box>
            </Stack>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleClose}>Cancel</Button>
            <Button type="submit" variant="contained">{editId ? 'Update' : 'Add'}</Button>
          </DialogActions>
        </form>
      </Dialog>

      {/* View Dialog */}
      <Dialog open={viewDialog} onClose={() => setViewDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>View Home Page</DialogTitle>
        <DialogContent dividers>
          {viewPage && (
            <Stack spacing={2}>
              <Typography variant="h6">Heading: {viewPage.heading}</Typography>
              <Typography variant="subtitle1">Subheading: {viewPage.subheading}</Typography>

              <Box display="flex" flexWrap="wrap" gap={2} mt={2}>
                {viewPage.backgroundImage?.map((img, idx) => (
                  <img
                    key={idx}
                    src={`http://localhost:5000/${img.replace(/\\/g, '/')}`}
                    alt={`bg-${idx}`}
                    style={{
                      width: 200,
                      height: 120,
                      objectFit: 'cover',
                      borderRadius: 6,
                      border: '1px solid #ddd'
                    }}
                  />
                ))}
              </Box>
            </Stack>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setViewDialog(false)}>Close</Button>
        </DialogActions>
      </Dialog>

      {/* Delete Confirmation */}
      <Dialog open={deleteDialog} onClose={() => setDeleteDialog(false)}>
        <DialogTitle>Delete Home Page</DialogTitle>
        <DialogContent>
          <Typography>Are you sure you want to delete this Home Page?</Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialog(false)}>Cancel</Button>
          <Button onClick={handleDelete} color="error" variant="contained">Delete</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
