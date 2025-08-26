import { useEffect, useCallback } from 'react';

export const useUrlState = (jsonData: string, onDataLoad: (data: string) => void) => {
  const updateUrl = useCallback((data: string) => {
    if (!data.trim()) {
      // 如果数据为空，清除URL参数
      window.history.replaceState({}, '', window.location.pathname);
      return;
    }

    try {
      // 验证JSON格式
      JSON.parse(data);
      
      // 将JSON数据编码到URL中
      const encodedData = encodeURIComponent(data);
      const newUrl = `${window.location.pathname}?data=${encodedData}`;
      window.history.replaceState({}, '', newUrl);
    } catch (error) {
      // JSON格式错误时不更新URL
      console.warn('无效的JSON格式，无法更新URL:', error);
    }
  }, []);

  const loadFromUrl = useCallback(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const encodedData = urlParams.get('data');
    
    if (encodedData) {
      try {
        const decodedData = decodeURIComponent(encodedData);
        // 验证JSON格式
        JSON.parse(decodedData);
        onDataLoad(decodedData);
      } catch (error) {
        console.warn('URL中的JSON数据格式错误:', error);
        // 清除无效的URL参数
        window.history.replaceState({}, '', window.location.pathname);
      }
    }
  }, [onDataLoad]);

  // 监听URL变化
  useEffect(() => {
    const handlePopState = () => {
      loadFromUrl();
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [loadFromUrl]);

  // 初始加载时从URL读取数据
  useEffect(() => {
    loadFromUrl();
  }, [loadFromUrl]);

  // 当JSON数据变化时更新URL
  useEffect(() => {
    updateUrl(jsonData);
  }, [jsonData, updateUrl]);

  const shareUrl = useCallback(() => {
    if (jsonData.trim()) {
      const encodedData = encodeURIComponent(jsonData);
      const shareUrl = `${window.location.origin}${window.location.pathname}?data=${encodedData}`;
      
      if (navigator.share) {
        navigator.share({
          title: 'taoJson - JSON解析工具',
          text: '查看这个JSON数据',
          url: shareUrl
        });
      } else {
        // 复制到剪贴板
        navigator.clipboard.writeText(shareUrl).then(() => {
          alert('链接已复制到剪贴板！');
        }).catch(() => {
          // 降级方案：手动选择文本
          const textArea = document.createElement('textarea');
          textArea.value = shareUrl;
          document.body.appendChild(textArea);
          textArea.select();
          document.execCommand('copy');
          document.body.removeChild(textArea);
          alert('链接已复制到剪贴板！');
        });
      }
    }
  }, [jsonData]);

  return {
    shareUrl,
    loadFromUrl
  };
};
