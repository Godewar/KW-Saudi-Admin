

// import React, { useState, useEffect } from 'react';
// import { Card, Table, Button, Modal, Form, Input, Select, Space, Popconfirm, message, Typography } from 'antd';
// import { PlusOutlined, EditOutlined, DeleteOutlined, SearchOutlined } from '@ant-design/icons';
// import { seoService } from 'api/seo';
// import { pagesService } from 'api/pages';

// const { Title } = Typography;

// const SeoManagement = () => {
//   const [seoData, setSeoData] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [modalVisible, setModalVisible] = useState(false);
//   const [form] = Form.useForm();
//   const [editingId, setEditingId] = useState(null);
//   const [pages, setPages] = useState([]);
//   const [search, setSearch] = useState('');
//   const [newPageName, setNewPageName] = useState(''); // new page state

//   const fetchSeoData = async () => {
//     try {
//       setLoading(true);
//       const data = await seoService.getAllSEO();
//       const transformedData = data.map(item => ({
//         ...item,
//         metaKeyword: item.metaKeywords || item.metaKeyword || ''
//       }));
//       setSeoData(transformedData);
//     } catch (error) {
//       console.error('SEO fetch error:', error);
//       message.error('Failed to fetch SEO data');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const fetchPages = async () => {
//     try {
//       const data = await pagesService.getAll();
//       setPages(data);
//     } catch (error) {
//       console.error('Pages fetch error:', error);
//       message.error('Failed to fetch pages');
//     }
//   };

//   useEffect(() => {
//     fetchSeoData();
//     fetchPages();
//   }, []);

//   const handleAdd = () => {
//     setEditingId(null);
//     form.resetFields();
//     setModalVisible(true);
//   };

//   const handleEdit = (record) => {
//     setEditingId(record._id);
//     const formData = {
//       ...record,
//       metaKeyword: record.metaKeywords || record.metaKeyword || ''
//     };
//     form.setFieldsValue(formData);
//     setModalVisible(true);
//   };

//   const handleDelete = async (id) => {
//     try {
//       await seoService.deleteSEO(id);
//       message.success('SEO entry deleted successfully');
//       fetchSeoData();
//     } catch (error) {
//       console.error('Delete error:', error);
//       message.error('Failed to delete SEO entry');
//     }
//   };

//   const handleSubmit = async (values) => {
//     try {
//       const submitData = {
//         ...values,
//         metaKeywords: values.metaKeyword
//       };
//       if (editingId) {
//         await seoService.updateSEO(editingId, submitData);
//         message.success('SEO entry updated successfully');
//       } else {
//         await seoService.createSEO(submitData);
//         message.success('SEO entry created successfully');
//       }
//       setModalVisible(false);
//       fetchSeoData();
//     } catch (error) {
//       console.error('Submit error:', error);
//       message.error('Failed to save SEO entry');
//     }
//   };

//   // ✅ Create new page directly
//   const handleCreatePage = async () => {
//     if (!newPageName.trim()) {
//       message.warning('Page name is required');
//       return;
//     }
//     try {
//       const newPage = await pagesService.create({ pageName: newPageName });
//       setPages(prev => [...prev, newPage]); // add to dropdown
//       form.setFieldsValue({ pageName: newPage.pageName }); // auto-select
//       setNewPageName('');
//       message.success('Page created successfully');
//     } catch (error) {
//       console.error('Create page error:', error);
//       message.error('Failed to create page');
//     }
//   };

//   const filteredData = seoData.filter(entry =>
//     entry.pageName?.toLowerCase().includes(search.toLowerCase())
//   );

//   const columns = [
//     {
//       title: 'Page Name',
//       dataIndex: 'pageName',
//       key: 'pageName',
//       sorter: (a, b) => a.pageName.localeCompare(b.pageName),
//       render: text => <b>{text}</b>
//     },
//     {
//       title: 'Meta Title',
//       dataIndex: 'metaTitle',
//       key: 'metaTitle',
//       ellipsis: true,
//     },
//     {
//       title: 'Meta Description',
//       dataIndex: 'metaDescription',
//       key: 'metaDescription',
//       ellipsis: true,
//     },
//     {
//       title: 'Meta Keyword',
//       dataIndex: 'metaKeyword',
//       key: 'metaKeyword',
//       ellipsis: true,
//     },
//     {
//       title: 'Actions',
//       key: 'actions',
//       render: (_, record) => (
//         <Space>
//           <Button
//             type="primary"
//             icon={<EditOutlined />}
//             onClick={() => handleEdit(record)}
//             size="small"
//           >
//             Edit
//           </Button>
//           <Popconfirm
//             title="Are you sure you want to delete this entry?"
//             onConfirm={() => handleDelete(record._id)}
//             okText="Yes"
//             cancelText="No"
//           >
//             <Button danger icon={<DeleteOutlined />} size="small">
//               Delete
//             </Button>
//           </Popconfirm>
//         </Space>
//       ),
//     },
//   ];

//   return (
//     <Card
//       title={<Title level={4} style={{ margin: 0 }}>SEO Management</Title>}
//       style={{ margin: '20px', boxShadow: '0 2px 8px rgb(206,32,39,255)' }}
//       extra={
//         <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>
//           Add SEO
//         </Button>
//       }
//     >
//       <Space style={{ marginBottom: 16 }}>
//         <Input
//           placeholder="Search by Page Name"
//           prefix={<SearchOutlined />}
//           value={search}
//           onChange={e => setSearch(e.target.value)}
//           allowClear
//           style={{ width: 240 }}
//         />
//       </Space>
//       <Table
//         columns={columns}
//         dataSource={filteredData}
//         loading={loading}
//         rowKey="_id"
//         pagination={{ pageSize: 10 }}
//         bordered
//         size="middle"
//         style={{ background: '#fff', borderRadius: 8 }}
//       />
//       <Modal
//         title={editingId ? 'Edit SEO Entry' : 'Add SEO Entry'}
//         open={modalVisible}
//         onCancel={() => setModalVisible(false)}
//         footer={null}
//         destroyOnClose
//       >
//         <Form
//           form={form}
//           layout="vertical"
//           onFinish={handleSubmit}
//           initialValues={{ pageName: '', metaTitle: '', metaDescription: '', metaKeyword: '' }}
//         >
//           <Form.Item
//             name="pageName"
//             label="Page Name"
//             rules={[{ required: true, message: 'Please select a page' }]}
//           >
//             <Select
//               showSearch
//               placeholder="Select or create a page"
//               optionFilterProp="children"
//               filterOption={(input, option) =>
//                 option?.children?.toLowerCase().includes(input.toLowerCase())
//               }
//               dropdownRender={menu => (
//                 <>
//                   {menu}
//                   <div style={{ display: 'flex', flexWrap: 'nowrap', padding: 8 }}>
//                     <Input
//                       style={{ flex: 'auto' }}
//                       placeholder="New page name"
//                       value={newPageName}
//                       onChange={e => setNewPageName(e.target.value)}
//                     />
//                     <Button type="link" onClick={handleCreatePage}>
//                       Add Page
//                     </Button>
//                   </div>
//                 </>
//               )}
//             >
//               {pages.map(page => (
//                 <Select.Option key={page._id} value={page.pageName || page.name || page.title}>
//                   {page.pageName || page.name || page.title}
//                 </Select.Option>
//               ))}
//             </Select>
//           </Form.Item>

//           <Form.Item
//             name="metaTitle"
//             label="Meta Title"
//             rules={[{ required: true, message: 'Please enter meta title' }]}
//           >
//             <Input placeholder="Meta title for SEO..." />
//           </Form.Item>

//           <Form.Item
//             name="metaDescription"
//             label="Meta Description"
//             rules={[{ required: true, message: 'Please enter meta description' }]}
//           >
//             <Input.TextArea rows={4} placeholder="Meta description for SEO..." />
//           </Form.Item>

//           <Form.Item
//             name="metaKeyword"
//             label="Meta Keyword"
//             rules={[{ required: true, message: 'Please enter meta keyword' }]}
//           >
//             <Input placeholder="Meta keywords, comma separated" />
//           </Form.Item>

//           <Form.Item style={{ textAlign: 'right', marginBottom: 0 }}>
//             <Space>
//               <Button onClick={() => setModalVisible(false)}>
//                 Cancel
//               </Button>
//               <Button type="primary" htmlType="submit">
//                 {editingId ? 'Update' : 'Create'}
//               </Button>
//             </Space>
//           </Form.Item>
//         </Form>
//       </Modal>
//     </Card>
//   );
// };

// export default SeoManagement;


import React, { useState, useEffect } from "react";
import {
  Box, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Button, Dialog, DialogTitle, DialogContent, DialogActions, TextField,
  IconButton, CircularProgress, Stack, Tooltip, Typography, InputAdornment
} from "@mui/material";
import { Add, Edit, Delete, Search } from "@mui/icons-material";
import { seoService } from "api/seo";
import { pagesService } from "api/pages";

const defaultForm = {
  pageName: "",
  metaTitle: "",
  metaDescription: "",
  metaKeywords: ""   // ✅ use plural consistently
};

export default function SeoManagement() {
  const [seoData, setSeoData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(defaultForm);
  const [editId, setEditId] = useState(null);
  const [pages, setPages] = useState([]);
  const [search, setSearch] = useState("");

  // Fetch SEO data
  const fetchSeoData = async () => {
    setLoading(true);
    try {
      const data = await seoService.getAllSEO();
      setSeoData(data);
    } catch (e) {
      console.error("SEO fetch error:", e);
      setSeoData([]);
    }
    setLoading(false);
  };

  // Fetch pages
  const fetchPages = async () => {
    try {
      const data = await pagesService.getAll();
      setPages(data);
    } catch (e) {
      console.error("Pages fetch error:", e);
    }
  };

  useEffect(() => {
    fetchSeoData();
    fetchPages();
  }, []);

  // Open modal
  const handleOpen = (seo = defaultForm) => {
    if (seo && seo._id) {
      setForm({
        pageName: seo.pageName || "",
        metaTitle: seo.metaTitle || "",
        metaDescription: seo.metaDescription || "",
        metaKeywords: seo.metaKeywords || ""   // ✅ fixed
      });
      setEditId(seo._id);
    } else {
      setForm(defaultForm);
      setEditId(null);
    }
    setOpen(true);
  };

  // Close modal
  const handleClose = () => {
    setForm(defaultForm);
    setEditId(null);
    setOpen(false);
  };

  // Handle input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Save SEO
  const handleSave = async (e) => {
    e.preventDefault();
    try {
      const submitData = { ...form };

      if (editId) {
        await seoService.updateSEO(editId, submitData);
      } else {
        await seoService.createSEO(submitData);
      }
      await fetchSeoData();
      handleClose();
    } catch (error) {
      console.error("Save error:", error);
      alert("Error saving SEO entry");
    }
  };

  // Delete SEO
  const handleDelete = async (id) => {
    try {
      await seoService.deleteSEO(id);
      await fetchSeoData();
    } catch (error) {
      console.error("Delete error:", error);
      alert("Error deleting SEO entry");
    }
  };

  // Filtered search
  const filteredData = seoData.filter((entry) =>
    entry.pageName?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Box sx={{ p: 4, maxWidth: "1200px", mx: "auto", bgcolor: "#fafafa", minHeight: "100vh" }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="h4" fontWeight="bold" color="text.primary">
          SEO Management
        </Typography>
        {/* <Button variant="contained" startIcon={<Add />} onClick={() => handleOpen()}>
          Add SEO
        </Button> */}
      </Stack>

      {/* Search Bar */}
      <TextField
        placeholder="Search by Page Name"
        variant="outlined"
        size="small"
        fullWidth
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <Search />
            </InputAdornment>
          )
        }}
        sx={{ mb: 2 }}
      />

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
                  <TableCell>Page Name</TableCell>
                  <TableCell>Meta Title</TableCell>
                  <TableCell>Meta Description</TableCell>
                  <TableCell>Meta Keywords</TableCell>
                  <TableCell align="center">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredData.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} align="center">No SEO entries found.</TableCell>
                  </TableRow>
                ) : (
                  filteredData.map((row) => (
                    <TableRow key={row._id} hover>
                      <TableCell>{row.pageName}</TableCell>
                      <TableCell>
                        <Tooltip title={row.metaTitle || ""} arrow>
                          <span style={{ display: "inline-block", maxWidth: 220, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                            {row.metaTitle}
                          </span>
                        </Tooltip>
                      </TableCell>
                      <TableCell>
                        <Tooltip title={row.metaDescription || ""} arrow>
                          <span style={{ display: "inline-block", maxWidth: 220, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                            {row.metaDescription}
                          </span>
                        </Tooltip>
                      </TableCell>
                      <TableCell>
                        <Tooltip title={row.metaKeywords || ""} arrow>
                          <span style={{ display: "inline-block", maxWidth: 220, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                            {row.metaKeywords}
                          </span>
                        </Tooltip>
                      </TableCell>
                      <TableCell align="center">
                        <IconButton color="primary" onClick={() => handleOpen(row)}><Edit /></IconButton>
                        {/* <IconButton color="error" onClick={() => handleDelete(row._id)}><Delete /></IconButton> */}
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      )}

      {/* Add/Edit Dialog */}
      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
        <DialogTitle>{editId ? "Edit SEO Entry" : "Add SEO Entry"}</DialogTitle>
        <form onSubmit={handleSave}>
          <DialogContent>
            <Stack spacing={2}>
              <TextField
                label="Page Name"
                name="pageName"
                value={form.pageName}
                onChange={handleChange}
                fullWidth
                required
                select
                SelectProps={{ native: true }}
              >
                {/* <option value="">Select a page</option> */}
                {pages.map((page) => (
                  <option key={page._id} value={page.pageName}>{page.pageName}</option>
                ))}
              </TextField>

              <TextField
                label="Meta Title"
                name="metaTitle"
                value={form.metaTitle}
                onChange={handleChange}
                fullWidth
                required
              />
              <TextField
                label="Meta Description"
                name="metaDescription"
                value={form.metaDescription}
                onChange={handleChange}
                multiline
                minRows={3}
                fullWidth
                required
              />
              <TextField
                label="Meta Keywords"
                name="metaKeywords"   // ✅ fixed
                value={form.metaKeywords}
                onChange={handleChange}
                fullWidth
                required
              />
            </Stack>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleClose}>Cancel</Button>
            <Button type="submit" variant="contained">
              {editId ? "Update" : "Add"}
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </Box>
  );
}

