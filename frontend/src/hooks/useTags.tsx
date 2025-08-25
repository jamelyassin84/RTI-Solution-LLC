import { useEffect } from 'react';
import { toast } from 'react-toastify';
import {
  clearError,
  createTag,
  deleteTag,
  fetchTags,
  selectTags,
  selectTagsError,
  selectTagsLoading,
  updateTag
} from '../store/slices/tagsSlice';
import { useAppDispatch, useAppSelector } from './redux';

export const useTags = () => {
  const dispatch = useAppDispatch();
  const tags = useAppSelector(selectTags);
  const loading = useAppSelector(selectTagsLoading);
  const error = useAppSelector(selectTagsError);

  // Fetch tags on mount
  useEffect(() => {
    dispatch(fetchTags());
  }, [dispatch]);

  // Handle errors
  useEffect(() => {
    if (error) {
      toast.error(error);
      dispatch(clearError());
    }
  }, [error, dispatch]);

  const handleCreateTag = async (tagData: any) => {
    try {
      await dispatch(createTag(tagData)).unwrap();
      toast.success('Tag created successfully');
    } catch (error: any) {
      toast.error((error as any)?.message || 'Failed to create tag');
      throw error;
    }
  };

  const handleUpdateTag = async (id: any, tagData: any) => {
    try {
      await dispatch(updateTag({ id, ...tagData })).unwrap();
      toast.success('Tag updated successfully');
    } catch (error: any) {
      toast.error((error as any)?.message || 'Failed to update tag');
      throw error;
    }
  };

  const handleDeleteTag = async (tagId: any) => {
    try {
      await dispatch(deleteTag(tagId)).unwrap();
      toast.success('Tag deleted successfully');
    } catch (error: any) {
      toast.error((error as any)?.message || 'Failed to delete tag');
      throw error;
    }
  };

  const refetch = () => {
    dispatch(fetchTags());
  };

  return {
    tags,
    loading,
    error,
    handleCreateTag,
    handleUpdateTag,
    handleDeleteTag,
    refetch,
  };
};
