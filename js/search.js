// A local search script with the help of [hexo-generator-search](https://github.com/PaicHyperionDev/hexo-generator-search)
// Copyright (C) 2015
// Joseph Pan <http://github.com/wzpan>
// Shuhao Mao <http://github.com/maoshuhao>
// This library is free software; you can redistribute it and/or modify
// it under the terms of the GNU Lesser General Public License as
// published by the Free Software Foundation; either version 2.1 of the
// License, or (at your option) any later version.
//
// This library is distributed in the hope that it will be useful, but
// WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the GNU
// Lesser General Public License for more details.
//
// You should have received a copy of the GNU Lesser General Public
// License along with this library; if not, write to the Free Software
// Foundation, Inc., 51 Franklin Street, Fifth Floor, Boston, MA
// 02110-1301 USA
//





//The source code in invalid in this theme, idk why :(
//Some changes made it work... I don't know if I can do this... Hope it won't make any trouble...
var searchFunc = function (path, searchId, resultId) {
  "use strict";

  var input = document.getElementById(searchId);
  var result = document.getElementById(resultId);

  if (!input || !result) return;

  var escapeHtml = function (value) {
    var div = document.createElement("div");
    div.textContent = value;
    return div.innerHTML;
  };

  var truncateText = function (value, length) {
    var characters = Array.from(value || "");
    if (characters.length <= 20) return characters.join("");
    return characters.slice(0, 20 - 1).join("") + "…";
  };

  var stripHtml = function (value) {
    var div = document.createElement("div");
    div.innerHTML = value || "";
    return (div.textContent || div.innerText || "").replace(/\s+/g, " ").trim();
  };

  fetch(path)
    .then(function (response) {
      if (!response.ok) throw new Error("无法加载搜索数据：" + response.status);
      return response.text();
    })
    .then(function (text) {
      var xml = new DOMParser().parseFromString(text, "application/xml");
      var entries = Array.from(xml.querySelectorAll("entry"));

      var render = function () {
        var query = input.value.trim().toLowerCase();
        result.innerHTML = "";

        if (!query) {
          result.classList.remove("active");
          return;
        }

        var keywords = query.split(/[\s\-]+/).filter(Boolean);
        var matches = [];

        entries.forEach(function (entry) {
          var title = entry.querySelector("title")?.textContent || "Untitled";
          var contentNode = entry.querySelector("content") || entry.querySelector("description");
          var content = stripHtml(contentNode ? contentNode.textContent : "");
          var url = entry.querySelector("url")?.textContent || "";
          var titleText = title.toLowerCase();
          var contentText = content.toLowerCase();

          if (!url || keywords.some(function (keyword) {
            return titleText.indexOf(keyword) === -1 && contentText.indexOf(keyword) === -1;
          })) return;

          var position = contentText.indexOf(keywords[0]);
          if (position < 0) position = titleText.indexOf(keywords[0]);

          var snippet = content;
          if (position >= 0 && content) {
            var start = Math.max(0, position - 30);
            var end = Math.min(content.length, position + 100);
            snippet = (start > 0 ? "…" : "") + content.slice(start, end) + (end < content.length ? "…" : "");
          }

          var displayTitle = truncateText(title, 20);
          var highlightedTitle = escapeHtml(displayTitle);

          keywords.forEach(function (keyword) {
            if (!keyword) return;
            var escaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
            var expression = new RegExp("(" + escaped + ")", "gi");
            highlightedTitle = highlightedTitle.replace(expression, '<em class="search-keyword">$1</em>');
          });

          matches.push({ title: highlightedTitle, snippet: snippet, url: url });
        });

        result.classList.add("active");
        if (!matches.length) {
          result.innerHTML = '<p class="search-empty">没有找到相关文章</p>';
          return;
        }

        result.innerHTML = '<ul class="search-result-list">' + matches.map(function (match) {
          return '<li><a href="' + escapeHtml(match.url) + '" class="search-result-title">' + match.title + '</a>' +
            (match.snippet ? '<p class="search-result">' + escapeHtml(match.snippet) + '</p>' : '') + '</li>';
        }).join("") + '</ul>';
      };

      input.addEventListener("input", render);
      input.addEventListener("search", render);
    })
    .catch(function (error) {
      result.classList.add("active");
      result.innerHTML = '<p class="search-empty">' + escapeHtml(error.message) + '</p>';
    });
};
