import React, { useState, useEffect } from 'react';
import {
  Box,
  Stack,
  Button,
  Paper,
  TextField,
  Typography,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  IconButton,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Alert,
  Snackbar,
  CircularProgress
} from '@mui/material';
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Visibility as VisibilityIcon,
  Save as SaveIcon,
  Cancel as CancelIcon
} from '@mui/icons-material';
import { newsService } from 'api/news';

const NewsManagement = () => {
  const [news, setNews] = useState([]);
  const [selectedNews, setSelectedNews] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [selectedNewsContent, setSelectedNewsContent] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [imagePreview, setImagePreview] = useState(null);
  const [additionalImagesPreview, setAdditionalImagesPreview] = useState([]);

  // Form state
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    author: '',
    tags: '',
    isPublished: false,
    location: '',
    eventDate: '',
    category: ''
  });

  // Fetch news on component mount
  useEffect(() => {
    fetchNews();
  }, []);

  const fetchNews = async () => {
    try {
      const response = await newsService.getAllNews();
      setNews(response);
    } catch (error) {
      showMessage('error', 'Failed to fetch news');
    }
  };

  const showMessage = (type, message) => {
    // You can implement a proper notification system here
    console.log(`${type}: ${message}`);
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleAdditionalImagesChange = (e) => {
    const files = Array.from(e.target.files);
    const previews = files.map(file => URL.createObjectURL(file));
    setAdditionalImagesPreview(previews);
  };

  const resetForm = () => {
    setFormData({
      title: '',
      content: '',
      author: '',
      tags: '',
      isPublished: false,
      location: '',
      eventDate: '',
      category: ''
    });
    setImagePreview(null);
    setAdditionalImagesPreview([]);
    setSelectedNews(null);
    setIsEditing(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formDataToSend = new FormData();
      
      // Add text fields
      Object.keys(formData).forEach(key => {
        if (formData[key] !== '' && formData[key] !== null) {
          formDataToSend.append(key, formData[key]);
        }
      });

      // Add images
      const coverImageInput = document.querySelector('input[name="coverImage"]');
      if (coverImageInput?.files[0]) {
        formDataToSend.append('coverImage', coverImageInput.files[0]);
      }

      const contentImageInput = document.querySelector('input[name="contentImage"]');
      if (contentImageInput?.files[0]) {
        formDataToSend.append('contentImage', contentImageInput.files[0]);
      }

      const additionalImagesInput = document.querySelector('input[name="additionalImages"]');
      if (additionalImagesInput?.files) {
        Array.from(additionalImagesInput.files).forEach(file => {
          formDataToSend.append('additionalImages', file);
        });
      }

      if (isEditing && selectedNews) {
        await newsService.updateNews(selectedNews._id, formDataToSend);
        showMessage('success', 'News updated successfully!');
      } else {
        await newsService.createNews(formDataToSend);
        showMessage('success', 'News created successfully!');
      }

      fetchNews();
      resetForm();
      setShowForm(false);
    } catch (error) {
      showMessage('error', error.error || 'Failed to save news');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (newsItem) => {
    setSelectedNews(newsItem);
    setIsEditing(true);
    setFormData({
      title: newsItem.title,
      content: newsItem.content,
      author: newsItem.author,
      tags: newsItem.tags?.join(', ') || '',
      isPublished: newsItem.isPublished,
      location: newsItem.location || '',
      eventDate: newsItem.eventDate ? new Date(newsItem.eventDate).toISOString().split('T')[0] : '',
      category: newsItem.category || ''
    });
    setImagePreview(newsItem.coverImage);
    setAdditionalImagesPreview(newsItem.additionalImages || []);
    setShowForm(true);
  };

  const handleDelete = async (newsId) => {
    if (!window.confirm('Are you sure you want to delete this news?')) {
      return;
    }

    try {
      await newsService.deleteNews(newsId);
      showMessage('success', 'News deleted successfully');
      fetchNews();
      if (selectedNews?._id === newsId) {
        resetForm();
        setShowForm(false);
      }
    } catch (error) {
      showMessage('error', 'Failed to delete news');
    }
  };

  const handleView = (newsItem) => {
    setSelectedNewsContent(newsItem);
  };

  const closeViewDialog = () => {
    setSelectedNewsContent(null);
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        News Management
      </Typography>

      {/* News Form */}
      <Paper sx={{ p: 3, mb: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h6">Add/Edit News</Typography>
          <Button
            variant="outlined"
            onClick={() => {
              if (showForm) {
                resetForm();
                setShowForm(false);
              } else {
                setShowForm(true);
                resetForm();
              }
            }}
          >
            {showForm ? 'Cancel' : 'Add News'}
          </Button>
        </Box>

        {showForm && (
          <form onSubmit={handleSubmit}>
            <Stack spacing={2}>
              <TextField
                name="title"
                label="Title"
                value={formData.title}
                onChange={handleInputChange}
                required
                fullWidth
              />

              <TextField
                name="content"
                label="Content"
                value={formData.content}
                onChange={handleInputChange}
                required
                multiline
                rows={4}
                fullWidth
              />

              <TextField
                name="author"
                label="Author"
                value={formData.author}
                onChange={handleInputChange}
                fullWidth
              />

              {/* <TextField
                name="tags"
                label="Tags (comma separated)"
                value={formData.tags}
                onChange={handleInputChange}
                fullWidth
              /> */}

              {/* <TextField
                name="category"
                label="Category"
                value={formData.category}
                onChange={handleInputChange}
                fullWidth
              /> */}

              <TextField
                name="location"
                label="Location"
                value={formData.location}
                onChange={handleInputChange}
                fullWidth
              />

              <TextField
                name="eventDate"
                label="Event Date"
                type="date"
                value={formData.eventDate}
                onChange={handleInputChange}
                InputLabelProps={{ shrink: true }}
                fullWidth
              />

              <FormControl fullWidth>
                <InputLabel>Published Status</InputLabel>
                <Select
                  name="isPublished"
                  value={formData.isPublished}
                  onChange={handleInputChange}
                  label="Published Status"
                >
                  <MenuItem value={true}>Published</MenuItem>
                  <MenuItem value={false}>Draft</MenuItem>
                </Select>
              </FormControl>

              <Box>
                <Typography variant="subtitle2" gutterBottom>
                  Cover Image
                </Typography>
                <input
                  type="file"
                  name="coverImage"
                  accept="image/*"
                  onChange={handleImageChange}
                  style={{ marginBottom: '10px' }}
                />
                {imagePreview && (
                  <img
                    src={imagePreview}
                    alt="Preview"
                    style={{ width: '100px', height: '100px', objectFit: 'cover' }}
                  />
                )}
              </Box>

              <Box>
                <Typography variant="subtitle2" gutterBottom>
                  Content Image
                </Typography>
                <input
                  type="file"
                  name="contentImage"
                  accept="image/*"
                  style={{ marginBottom: '10px' }}
                />
              </Box>

              <Box>
                <Typography variant="subtitle2" gutterBottom>
                  Additional Images (up to 10)
                </Typography>
                <input
                  type="file"
                  name="additionalImages"
                  accept="image/*"
                  multiple
                  onChange={handleAdditionalImagesChange}
                  style={{ marginBottom: '10px' }}
                />
                {additionalImagesPreview.length > 0 && (
                  <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                    {additionalImagesPreview.map((preview, index) => (
                      <img
                        key={index}
                        src={preview}
                        alt={`Additional ${index + 1}`}
                        style={{ width: '80px', height: '80px', objectFit: 'cover' }}
                      />
                    ))}
                  </Box>
                )}
              </Box>

              <Box sx={{ display: 'flex', gap: 2 }}>
                <Button
                  type="submit"
                  variant="contained"
                  disabled={loading}
                  startIcon={loading ? <CircularProgress size={20} /> : <SaveIcon />}
                >
                  {loading ? 'Saving...' : isEditing ? 'Update News' : 'Create News'}
                </Button>
                <Button
                  variant="outlined"
                  onClick={() => {
                    resetForm();
                    setShowForm(false);
                  }}
                  startIcon={<CancelIcon />}
                >
                  Cancel
                </Button>
              </Box>
            </Stack>
          </form>
        )}
      </Paper>

      {/* News Table */}
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>
          All News
        </Typography>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Image</TableCell>
                <TableCell>Title</TableCell>
                <TableCell>Author</TableCell>
                <TableCell>Location</TableCell>
                <TableCell>Event Date</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {news.map((newsItem) => (
                <TableRow key={newsItem._id}>
                  <TableCell>
                    {newsItem.coverImage && (
                      <img
                        src={`http://localhost:5000/${newsItem.coverImage}`}
                        alt={newsItem.title}
                        style={{ width: '50px', height: '50px', objectFit: 'cover' }}
                      />
                    )}
                  </TableCell>
                  <TableCell>{newsItem.title}</TableCell>
                  <TableCell>{newsItem.author}</TableCell>
                  <TableCell>{newsItem.location || '-'}</TableCell>
                  <TableCell>
                    {newsItem.eventDate ? new Date(newsItem.eventDate).toLocaleDateString() : '-'}
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={newsItem.isPublished ? 'Published' : 'Draft'}
                      color={newsItem.isPublished ? 'success' : 'default'}
                      size="small"
                    />
                  </TableCell>
                  <TableCell>
                    <Stack direction="row" spacing={1}>
                      <IconButton
                        size="small"
                        onClick={() => handleView(newsItem)}
                        color="primary"
                      >
                        <VisibilityIcon />
                      </IconButton>
                      <IconButton
                        size="small"
                        onClick={() => handleEdit(newsItem)}
                        color="secondary"
                      >
                        <EditIcon />
                      </IconButton>
                      <IconButton
                        size="small"
                        onClick={() => handleDelete(newsItem._id)}
                        color="error"
                      >
                        <DeleteIcon />
                      </IconButton>
                    </Stack>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {/* View News Dialog */}
      <Dialog
        open={!!selectedNewsContent}
        onClose={closeViewDialog}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle>
          {selectedNewsContent?.title}
        </DialogTitle>
        <DialogContent>
          {selectedNewsContent && (
            <Box>
              {selectedNewsContent.coverImage && (
                <img
                  src={`http://localhost:5000/${selectedNewsContent.coverImage}`}
                  alt={selectedNewsContent.title}
                  style={{ width: '100%', maxHeight: '300px', objectFit: 'cover', marginBottom: '20px' }}
                />
              )}

              {(selectedNewsContent.location || selectedNewsContent.eventDate) && (
                <Box sx={{ mb: 2, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                  {selectedNewsContent.location && (
                    <Chip
                      icon={<span>📍</span>}
                      label={`${selectedNewsContent.location}`}
                      variant="outlined"
                    />
                  )}
                  {selectedNewsContent.eventDate && (
                    <Chip
                      icon={<span>📅</span>}
                      label={`${new Date(selectedNewsContent.eventDate).toLocaleDateString('en-GB', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}`}
                      variant="outlined"
                    />
                  )}
                </Box>
              )}

              <Typography variant="body2" color="text.secondary" gutterBottom>
                By {selectedNewsContent.author}
              </Typography>

              <Typography variant="body1" sx={{ whiteSpace: 'pre-wrap' }}>
                {selectedNewsContent.content}
              </Typography>

              {selectedNewsContent.additionalImages && selectedNewsContent.additionalImages.length > 0 && (
                <Box sx={{ mt: 2 }}>
                  <Typography variant="h6" gutterBottom>
                    Additional Images
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                    {selectedNewsContent.additionalImages.map((image, index) => (
                      <img
                        key={index}
                        src={`http://localhost:5000/${image}`}
                        alt={`Additional ${index + 1}`}
                        style={{ width: '150px', height: '150px', objectFit: 'cover' }}
                      />
                    ))}
                  </Box>
                </Box>
              )}

              {selectedNewsContent.tags?.length > 0 && (
                <Box sx={{ mt: 2 }}>
                  <Typography variant="h6" gutterBottom>
                    Tags
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                    {selectedNewsContent.tags.map((tag) => (
                      <Chip
                        key={tag}
                        label={tag}
                        variant="outlined"
                        size="small"
                      />
                    ))}
                  </Box>
                </Box>
              )}
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={closeViewDialog}>Close</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default NewsManagement;
