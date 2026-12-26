import { useCallback, useEffect, useState } from 'react';
import { fetchPostsRequest } from '../services/postService';
import { getErrorMessage } from '../services/api';

export function usePosts({ pageSize = 6, search = '', sort = 'newest' } = {}) {
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: pageSize,
    total: 0,
    totalPages: 1,
    hasMore: false,
  });
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState('');

  const loadPosts = useCallback(
    async (targetPage = 1, append = false) => {
      try {
        if (append) {
          setLoadingMore(true);
        } else {
          setLoading(true);
        }
        setError('');

        const data = await fetchPostsRequest({
          page: targetPage,
          limit: pageSize,
          ...(search && { search }),
          sort,
        });

        setPosts((prev) => (append ? [...prev, ...data.posts] : data.posts));
        setPagination(data.pagination);
        setPage(targetPage);
      } catch (err) {
        setError(getErrorMessage(err, 'Failed to fetch posts.'));
      } finally {
        setLoading(false);
        setLoadingMore(false);
      }
    },
    [pageSize, search, sort]
  );

  useEffect(() => {
    loadPosts(1, false);
  }, [loadPosts]);

  const loadMore = useCallback(() => {
    if (pagination.hasMore && !loadingMore) {
      loadPosts(page + 1, true);
    }
  }, [loadPosts, loadingMore, page, pagination.hasMore]);

  const updatePost = useCallback((updatedPost) => {
    setPosts((prev) =>
      prev.map((item) => (item._id === updatedPost._id ? updatedPost : item))
    );
  }, []);

  const prependPost = useCallback((newPost) => {
    setPosts((prev) => [newPost, ...prev]);
    setPagination((prev) => ({ ...prev, total: prev.total + 1 }));
  }, []);

  const removePost = useCallback((postId) => {
    setPosts((prev) => prev.filter((item) => item._id !== postId));
    setPagination((prev) => ({ ...prev, total: Math.max(0, prev.total - 1) }));
  }, []);

  return {
    posts,
    pagination,
    loading,
    loadingMore,
    error,
    reload: () => loadPosts(1, false),
    loadMore,
    updatePost,
    prependPost,
    removePost,
  };
}

export default usePosts;
