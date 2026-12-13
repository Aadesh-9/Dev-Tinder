import axios from "axios";
import { Fragment, useCallback, useEffect, useRef, useState } from "react";
import { BASE_URL } from "../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { addFeed } from "../utils/feedSlice";
import UserCard from "./UserCard";

const PAGE_SIZE = 10;

const Feed = () => {
  const dispatch = useDispatch();
  const { users: feed, nextPage, hasMore } = useSelector((store) => store.feed);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const loadingRef = useRef(false);
  const loadMoreRef = useRef(null);

  const getFeed = useCallback(async () => {
    if (loadingRef.current || !hasMore) return;
    loadingRef.current = true;
    setIsLoading(true);
    setError("");

    try {
      const response = await axios.get(BASE_URL + "/user/feed", {
        params: { page: nextPage, limit: PAGE_SIZE },
        withCredentials: true,
      });
      dispatch(addFeed(response.data));
    } catch {
      setError("Could not load the feed. Please try again.");
    } finally {
      loadingRef.current = false;
      setIsLoading(false);
    }
  }, [dispatch, hasMore, nextPage]);

  useEffect(() => {
    if (feed === null) {
      void getFeed();
    }
  }, [feed, getFeed]);

  useEffect(() => {
    const target = loadMoreRef.current;
    if (!target || !hasMore || isLoading) return undefined;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        void getFeed();
      }
    });

    observer.observe(target);
    return () => observer.disconnect();
  }, [feed?.length, getFeed, hasMore, isLoading]);

  if (feed === null) {
    return <p className="py-10 text-center">Loading feed...</p>;
  }

  if (feed.length === 0 && !hasMore)
    return (
      <h1 className="flex justify-center m-52 text-3xl">No more users.</h1>
    );

  return (
    <div className="flex flex-col items-center gap-4 my-5">
      {feed.map((user, index) => (
        <Fragment key={user._id}>
          <UserCard user={user} />
          {index === feed.length - 3 && hasMore && (
            <div
              ref={loadMoreRef}
              aria-hidden="true"
              className="h-px w-full"
            />
          )}
        </Fragment>
      ))}
      {isLoading && <p className="py-4">Loading more developers...</p>}
      {error && (
        <div className="flex flex-col items-center gap-2 py-4">
          <p role="alert" className="text-error">{error}</p>
          <button className="btn btn-primary" onClick={() => void getFeed()}>
            Try again
          </button>
        </div>
      )}
    </div>
  );
};

export default Feed;
