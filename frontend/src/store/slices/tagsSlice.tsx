import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { tagAPI } from '../../services/api';
import { Tag } from '../../types';
import { RootState } from '../store';

interface TagsState {
  items: Tag[];
  loading: boolean;
  error: string | null;
}

// Async thunks for API calls
export const fetchTags = createAsyncThunk<
  Tag[],
  void,
  { rejectValue: string }
>(
  'tags/fetchTags',
  async (_, { rejectWithValue }) => {
    try {
      const response = await tagAPI.getTags();
      return response;
    } catch (error: any) {
      return rejectWithValue(error?.message || 'Failed to fetch tags');
    }
  }
);

export const createTag = createAsyncThunk<
  Tag,
  Partial<Tag>,
  { rejectValue: string }
>(
  'tags/createTag',
  async (tagData, { rejectWithValue }) => {
    try {
      const response = await tagAPI.createTag(tagData);
      return response;
    } catch (error: any) {
      return rejectWithValue(error?.message || 'Failed to create tag');
    }
  }
);

export const updateTag = createAsyncThunk<
  Tag,
  { id: number; tagData: Partial<Tag> },
  { rejectValue: string }
>(
  'tags/updateTag',
  async ({ id, tagData }, { rejectWithValue }) => {
    try {
      const response = await tagAPI.updateTag(id, tagData);
      return response;
    } catch (error: any) {
      return rejectWithValue(error?.message || 'Failed to update tag');
    }
  }
);

export const deleteTag = createAsyncThunk<
  number,
  number,
  { rejectValue: string }
>(
  'tags/deleteTag',
  async (id, { rejectWithValue }) => {
    try {
      await tagAPI.deleteTag(id);
      return id;
    } catch (error: any) {
      return rejectWithValue(error?.message || 'Failed to delete tag');
    }
  }
);

const initialState: TagsState = {
  items: [],
  loading: false,
  error: null,
};

const tagsSlice = createSlice({
  name: 'tags',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch tags
      .addCase(fetchTags.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTags.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchTags.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to fetch tags';
      })
      
      // Create tag
      .addCase(createTag.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createTag.fulfilled, (state, action) => {
        state.loading = false;
        state.items.push(action.payload);
      })
      .addCase(createTag.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to create tag';
      })
      
      // Update tag
      .addCase(updateTag.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateTag.fulfilled, (state, action) => {
        state.loading = false;
        const updatedTag = action.payload;
        const index = state.items.findIndex(tag => tag.id === updatedTag.id);
        if (index !== -1) {
          state.items[index] = updatedTag;
        }
      })
      .addCase(updateTag.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to update tag';
      })
      
      // Delete tag
      .addCase(deleteTag.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteTag.fulfilled, (state, action) => {
        state.loading = false;
        state.items = state.items.filter(tag => tag.id !== action.payload);
      })
      .addCase(deleteTag.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to delete tag';
      });
  },
});

export const { clearError } = tagsSlice.actions;

// Selectors
export const selectTags = (state: RootState) => state.tags.items;
export const selectTagsLoading = (state: RootState) => state.tags.loading;
export const selectTagsError = (state: RootState) => state.tags.error;

export default tagsSlice.reducer;
