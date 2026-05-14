// 全局JavaScript文件

// 模拟实时数据更新
class DataSimulator {
    constructor() {
        this.stocks = [
            { code: '000001', name: '平安银行', price: 10.25, change: 2.34, volume: 1256000 },
            { code: '000002', name: '万科A', price: 14.68, change: -1.28, volume: 893000 },
            { code: '000858', name: '五粮液', price: 158.32, change: 1.56, volume: 452000 },
            { code: '600519', name: '贵州茅台', price: 1685.50, change: 0.85, volume: 128000 },
            { code: '300750', name: '宁德时代', price: 198.45, change: 3.21, volume: 679000 }
        ];
        
        this.forex = [
            { pair: 'EUR/USD', bid: 1.0925, ask: 1.0928, change: 0.15 },
            { pair: 'GBP/USD', bid: 1.2650, ask: 1.2653, change: -0.08 },
            { pair: 'USD/JPY', bid: 148.32, ask: 148.35, change: 0.22 },
            { pair: 'AUD/USD', bid: 0.6580, ask: 0.6583, change: -0.12 }
        ];
        
        this.crypto = [
            { name: 'Bitcoin', symbol: 'BTC', price: 52345.50, change: 2.34 },
            { name: 'Ethereum', symbol: 'ETH', price: 3120.75, change: 1.56 },
            { name: 'Binance Coin', symbol: 'BNB', price: 412.30, change: -0.89 }
        ];
    }
    
    // 更新股票数据
    updateStocks() {
        return this.stocks.map(stock => ({
            ...stock,
            price: stock.price * (1 + (Math.random() - 0.5) * 0.02),
            change: stock.change + (Math.random() - 0.5) * 0.5,
            volume: stock.volume * (1 + (Math.random() - 0.5) * 0.1)
        }));
    }
    
    // 获取实时行情
    getRealtimeQuotes() {
        return {
            stocks: this.updateStocks(),
            forex: this.forex,
            crypto: this.crypto,
            timestamp: new Date().toISOString()
        };
    }
}

// 图表管理类
class ChartManager {
    constructor() {
        this.charts = {};
    }
    
    // 创建K线图
    createKLineChart(containerId, data) {
        const chart = echarts.init(document.getElementById(containerId));
        const option = {
            tooltip: { trigger: 'axis', axisPointer: { type: 'cross' } },
            legend: { data: ['日K', 'MA5', 'MA10', 'MA20'] },
            grid: { left: '10%', right: '10%', bottom: '15%' },
            xAxis: { type: 'category', data: data.dates, scale: true },
            yAxis: { type: 'value', scale: true },
            series: [
                {
                    name: '日K',
                    type: 'candlestick',
                    data: data.kline,
                    itemStyle: {
                        color: '#ef4444',
                        color0: '#10b981',
                        borderColor: '#ef4444',
                        borderColor0: '#10b981'
                    }
                },
                {
                    name: 'MA5',
                    type: 'line',
                    data: data.ma5,
                    smooth: true,
                    lineStyle: { color: '#4361ee', width: 2 }
                },
                {
                    name: 'MA10',
                    type: 'line',
                    data: data.ma10,
                    smooth: true,
                    lineStyle: { color: '#f8961e', width: 2 }
                },
                {
                    name: 'MA20',
                    type: 'line',
                    data: data.ma20,
                    smooth: true,
                    lineStyle: { color: '#f72585', width: 2 }
                }
            ],
            dataZoom: [{ type: 'inside' }, { type: 'slider' }]
        };
        chart.setOption(option);
        this.charts[containerId] = chart;
        return chart;
    }
    
    // 创建走势图
    createLineChart(containerId, data) {
        const chart = echarts.init(document.getElementById(containerId));
        const option = {
            tooltip: { trigger: 'axis' },
            legend: { data: data.series.map(s => s.name) },
            grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
            xAxis: { type: 'category', boundaryGap: false, data: data.dates },
            yAxis: { type: 'value' },
            series: data.series.map(s => ({
                name: s.name,
                type: 'line',
                data: s.data,
                smooth: true,
                symbol: 'none',
                areaStyle: s.areaStyle ? { opacity: 0.1 } : undefined
            }))
        };
        chart.setOption(option);
        this.charts[containerId] = chart;
        return chart;
    }
    
    // 创建柱状图
    createBarChart(containerId, data) {
        const chart = echarts.init(document.getElementById(containerId));
        const option = {
            tooltip: { trigger: 'axis' },
            legend: { data: data.series.map(s => s.name) },
            grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
            xAxis: { type: 'category', data: data.categories },
            yAxis: { type: 'value' },
            series: data.series.map(s => ({
                name: s.name,
                type: 'bar',
                data: s.data,
                itemStyle: {
                    color: s.color || '#4361ee',
                    borderRadius: [4, 4, 0, 0]
                }
            }))
        };
        chart.setOption(option);
        this.charts[containerId] = chart;
        return chart;
    }
    
    // 创建饼图
    createPieChart(containerId, data) {
        const chart = echarts.init(document.getElementById(containerId));
        const option = {
            tooltip: { trigger: 'item' },
            legend: { orient: 'vertical', left: 'left' },
            series: [
                {
                    name: data.name,
                    type: 'pie',
                    radius: ['50%', '70%'],
                    avoidLabelOverlap: false,
                    itemStyle: {
                        borderRadius: 10,
                        borderColor: '#fff',
                        borderWidth: 2
                    },
                    label: { show: false },
                    emphasis: { scale: true },
                    data: data.items
                }
            ]
        };
        chart.setOption(option);
        this.charts[containerId] = chart;
        return chart;
    }
    
    // 调整所有图表大小
    resizeAll() {
        Object.values(this.charts).forEach(chart => {
            if (chart) chart.resize();
        });
    }
}

// 预警管理类
class AlertManager {
    constructor() {
        this.alerts = [];
        this.listeners = [];
    }
    
    // 添加预警
    addAlert(alert) {
        this.alerts.push({
            ...alert,
            id: Date.now() + Math.random(),
            time: new Date().toISOString(),
            status: 'active'
        });
        this.notifyListeners();
    }
    
    // 移除预警
    removeAlert(alertId) {
        this.alerts = this.alerts.filter(a => a.id !== alertId);
        this.notifyListeners();
    }
    
    // 添加监听器
    addListener(callback) {
        this.listeners.push(callback);
    }
    
    // 通知所有监听器
    notifyListeners() {
        this.listeners.forEach(callback => callback(this.alerts));
    }
    
    // 检查价格预警
    checkPriceAlerts(currentPrice, symbol, threshold) {
        if (currentPrice >= threshold) {
            this.addAlert({
                type: 'price',
                symbol: symbol,
                message: `${symbol} 价格已达到 ${currentPrice}`,
                level: 'warning'
            });
        }
    }
}

// 初始化
document.addEventListener('DOMContentLoaded', () => {
    // 更新时间显示
    function updateTime() {
        const timeElements = document.querySelectorAll('.update-time');
        timeElements.forEach(el => {
            el.textContent = new Date().toLocaleTimeString();
        });
    }
    setInterval(updateTime, 1000);
    
    // 窗口大小改变时调整图表
    window.addEventListener('resize', () => {
        if (window.chartManager) {
            window.chartManager.resizeAll();
        }
    });
});

// 导出全局实例
window.dataSimulator = new DataSimulator();
window.chartManager = new ChartManager();
window.alertManager = new AlertManager();