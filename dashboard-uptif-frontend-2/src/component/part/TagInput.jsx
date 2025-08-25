import React, { forwardRef, useState, useEffect } from 'react';

const TagInput = forwardRef(function TagInput(
  {
    label = "",
    forInput,
    type = "text",
    placeholder = "",
    isRequired = false,
    isDisabled = false,
    errorMessage,
    initialTags = [],
    onTagsChange,
    fetchSuggestions,
    ...props
  },
  ref
) {
  const [tags, setTags] = useState(initialTags);
  const [suggestions, setSuggestions] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const removeTags = (indexToRemove) => {
    const newTags = tags.filter((_, index) => index !== indexToRemove);
    setTags(newTags);
    if (onTagsChange) {
      onTagsChange(newTags);
    }
  };

  const addTags = (tag) => {
    if (tag !== "") {
      const newTags = [...tags, tag];
      setTags(newTags);
      if (onTagsChange) {
        onTagsChange(newTags);
      }
    }
  };

  const handleKeyUp = async (event) => {
    if (event.key === "Enter" && event.target.value !== "") {
      addTags(event.target.value);
      event.target.value = "";
    } else if (fetchSuggestions) {
      setIsLoading(true);
      const suggestions = await fetchSuggestions(event.target.value);
      setSuggestions(suggestions);
      setIsLoading(false);
    }
  };

  const handleSuggestionClick = (suggestion) => {
    addTags(suggestion);
    setSuggestions([]);
  };

  return (
    <>
      {label !== "" && (
        <div className="mb-3">
          <label htmlFor={forInput} className="form-label fw-bold">
            {label}
            {isRequired ? <span className="text-danger"> *</span> : ""}
            {errorMessage ? (
              <span className="fw-normal text-danger"> {errorMessage}</span>
            ) : (
              ""
            )}
          </label>
            <ul id="tags">
              {tags.map((tag, index) => (
                <li key={index} className="tag">
                  <span className='tag-title'>{tag}</span>
                  <span
                    className='tag-close-icon'
                    onClick={() => removeTags(index)}
                  >
                    x
                  </span>
                </li>
              ))}
            </ul>
            {type === "textarea" ? (
              <textarea
                rows="5"
                id={forInput}
                name={forInput}
                className="form-control"
                placeholder={placeholder}
                ref={ref}
                disabled={isDisabled}
                onKeyUp={handleKeyUp}
                {...props}
              ></textarea>
            ) : (
              <input
                id={forInput}
                name={forInput}
                type={type}
                className="form-control"
                placeholder={placeholder}
                ref={ref}
                disabled={isDisabled}
                onKeyUp={handleKeyUp}
                {...props}
              />
            )}
        </div>
      )}
      {label === "" && (
        <>
          <div className="tags-input">
            <ul id="tags">
              {tags.map((tag, index) => (
                <li key={index} className="tag">
                  <span className='tag-title'>{tag}</span>
                  <span
                    className='tag-close-icon'
                    onClick={() => removeTags(index)}
                  >
                    x
                  </span>
                </li>
              ))}
            </ul>
            {type === "textarea" ? (
              <textarea
                rows="5"
                id={forInput}
                name={forInput}
                className="form-control"
                placeholder={placeholder}
                ref={ref}
                disabled={isDisabled}
                onKeyUp={handleKeyUp}
                {...props}
              ></textarea>
            ) : (
              <input
                id={forInput}
                name={forInput}
                type={type}
                className="form-control"
                placeholder={placeholder}
                ref={ref}
                disabled={isDisabled}
                onKeyUp={handleKeyUp}
                {...props}
              />
            )}
          </div>
          {errorMessage ? (
            <span className="small ms-1 text-danger">
              {placeholder.charAt(0).toUpperCase() +
                placeholder.substr(1).toLowerCase() +
                " " +
                errorMessage}
            </span>
          ) : (
            ""
          )}
        </>
      )}
      {isLoading && <div>Loading...</div>}
      <ul>
        {suggestions.map((suggestion, index) => (
          <li key={index} onClick={() => handleSuggestionClick(suggestion)}>
            {suggestion}
          </li>
        ))}
      </ul>
    </>
  );
});

export default TagInput;
