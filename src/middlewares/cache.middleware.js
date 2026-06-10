import redis from "../config/redis.js";

/**
 * Cache middleware
 * @param {number} ttl - Thời gian cache tính bằng giây
 * @param {function} keyFn - Tuỳ chỉnh cache key (optional)
 */

export const cache = (ttl = 3600, keyFn) => async (req, res, next) => {
    // only cache GET requests
    if (req.method !== 'GET') {
        return next();
    }
    const cacheKey = keyFn ? keyFn(req) : `cache:${req.originalUrl}`; // Sử dụng URL gốc làm cache key nếu không có keyFn tuỳ chỉnh
    console.log(`Cache key: ${cacheKey}`);
    try {
        const cachedData = await redis.get(cacheKey); 
        if (cachedData) {
            return res.status(200).json({
                success: true,
                message: 'Data retrieved successfully (from cache)',
                data: JSON.parse(cachedData),
                fromCache: true 
            });
        }   
        // Override res.json để lưu dữ liệu vào cache trước khi gửi phản hồi
        const originalJson = res.json.bind(res);
        res.json = (data) => {
            if(res.statusCode === 200) { // Chỉ cache khi status code là 200
                redis.set(cacheKey, JSON.stringify(data), 'EX', ttl);
            }
            return originalJson(data);
        };
        
        next();
    } catch (error) {
        console.error('Error accessing cache:', error);
        // Nếu có lỗi khi truy cập cache, tiếp tục xử lý yêu cầu bình thường
        next();
    }
}

export const invalidateCache = async (...patterns) => {
    try {
        for (const pattern of patterns) {// Xóa tất cả cache keys khớp với pattern
            const keys = await redis.keys(pattern);// Lấy tất cả keys khớp với pattern
            if (keys.length > 0) {// Nếu có keys khớp, xóa chúng khỏi cache
                await redis.del(keys);// Xóa tất cả keys khớp với pattern
            }
        }
    } catch (error) {
        console.error('Error invalidating cache:', error);
    }
}

