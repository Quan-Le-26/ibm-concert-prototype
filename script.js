// Sample data for the table
const tableData = [
    {
        kpiName: 'ACTIVE_CI_CREATED',
        expertAdviceHigh: '- **Likely root cause:** `ACTIVE_CI_CREATED` crossing the...',
        expertAdviceLow: '## Root Cause Analysisnn- **Lower threshold violation** indicates reduced...',
        resourceType: 'MQQueueManager',
        sourceData: 'CDP>MQQueueManager>ZOU_SMF115_1_LOG',
        updateOn: '',
        updatedBy: ''
    },
    {
        kpiName: 'ACTIVE_DBATS',
        expertAdviceHigh: '## Root Causenn- Excessive concurrent application connections exceeding...',
        expertAdviceLow: '## Root Cause: Lower ACTIVE_DBATS Threshold Violationnn- Reduced...',
        resourceType: 'Db2Subsystem',
        sourceData: 'CDP>Db2Subsystem>ZOU_SMF100_0_SYS',
        updateOn: '',
        updatedBy: ''
    },
    {
        kpiName: 'ALLOC_ARCH_LOG_RD',
        expertAdviceHigh: '## Root Causenn- High archive log read allocations indicate excessive MQ log...',
        expertAdviceLow: '## Root Cause Analysisnn* Lower threshold crossing indicates reduced...',
        resourceType: 'MQQueueManager',
        sourceData: 'CDP>MQQueueManager>ZOU_SMF115_1_LOG',
        updateOn: '',
        updatedBy: ''
    },
    {
        kpiName: 'ALLOC_ARCH_LOG_WR',
        expertAdviceHigh: '## Root Causenn* High archive log write allocation indicates excessive logging...',
        expertAdviceLow: '## Root Cause Analysisnn* Lower threshold violation indicates reduced...',
        resourceType: 'MQQueueManager',
        sourceData: 'CDP>MQQueueManager>ZOU_SMF115_1_LOG',
        updateOn: '',
        updatedBy: ''
    },
    {
        kpiName: 'APPC_USERS_TOT',
        expertAdviceHigh: '## Root Causenn- Excessive APPC (Advanced Program-to-Program...',
        expertAdviceLow: '## Root Cause Analysisnn- Reduction in APPC user sessions indicates potential...',
        resourceType: 'zOS',
        sourceData: 'CDP>zOS>ZOU_SMF70_1_SYS',
        updateOn: '',
        updatedBy: ''
    },
    {
        kpiName: 'ASYNCH_WRT_OPER',
        expertAdviceHigh: '## Root Causenn- High asynchronous write operations indicate MQ buffer poo...',
        expertAdviceLow: '## Root Cause Analysisnn* Lower asynchronous write operations indicate...',
        resourceType: 'MQBufferPool',
        sourceData: 'CDP>MQBufferPool>ZOU_SMF115_215_BP',
        updateOn: '',
        updatedBy: ''
    },
    {
        kpiName: 'ASYNC_REQ_COMP',
        expertAdviceHigh: '## Root Causenn- Higher ASYNC_REQ_COMP indicates increased...',
        expertAdviceLow: '## Root Causenn- Lower ASYNC_REQ_COMP indicates reduced...',
        resourceType: 'ZCouplingFacility',
        sourceData: 'CDP>ZCouplingFacility>ZOU_SMF74_4_REQ',
        updateOn: '',
        updatedBy: ''
    },
    {
        kpiName: 'AUX_PRIV_NOBP_64',
        expertAdviceHigh: '## Root Causenn- Excessive auxiliary storage usage for 64-bit private memor...',
        expertAdviceLow: '## Root Cause Analysisnn- Lower threshold violation indicates insufficient...',
        resourceType: 'Db2Subsystem',
        sourceData: 'CDP>Db2Subsystem>ZOU_SMF100_4_STG',
        updateOn: '',
        updatedBy: ''
    },
    {
        kpiName: 'AUX_PRIV_STG',
        expertAdviceHigh: '## Root Causenn- Excessive auxiliary storage usage by Db2 private address...',
        expertAdviceLow: '- Likely root cause for a **Lower Threshold** alert on **AUX_PRIV_STG**:...',
        resourceType: 'Db2Subsystem',
        sourceData: 'CDP>Db2Subsystem>ZOU_SMF100_4_STG',
        updateOn: '',
        updatedBy: ''
    },
    {
        kpiName: 'AUX_PRIV_STG_64',
        expertAdviceHigh: '## Root Causenn- Excessive 64-bit private storage allocation by Db2 threa...',
        expertAdviceLow: '## Root Cause Analysisnn- Lower threshold violation indicates insufficient...',
        resourceType: 'Db2Subsystem',
        sourceData: 'CDP>Db2Subsystem>ZOU_SMF100_4_STG',
        updateOn: '',
        updatedBy: ''
    }
];

// Function to truncate text
function truncateText(text, maxLength = 60) {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
}

// Function to populate the table
function populateTable() {
    const tableBody = document.getElementById('tableBody');
    tableBody.innerHTML = '';

    tableData.forEach(row => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td class="kpi-name">${row.kpiName}</td>
            <td>${truncateText(row.expertAdviceHigh)}</td>
            <td>${truncateText(row.expertAdviceLow)}</td>
            <td>${row.resourceType}</td>
            <td>${row.sourceData}</td>
            <td>${row.updateOn}</td>
            <td>${row.updatedBy}</td>
        `;
        tableBody.appendChild(tr);
    });
}

// Search functionality
function setupSearch() {
    const searchInput = document.querySelector('.search-input');
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const rows = document.querySelectorAll('.data-table tbody tr');
        
        rows.forEach(row => {
            const text = row.textContent.toLowerCase();
            if (text.includes(searchTerm)) {
                row.style.display = '';
            } else {
                row.style.display = 'none';
            }
        });
    });
}

// Tab switching functionality
function setupTabs() {
    const tabs = document.querySelectorAll('.tab-btn');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
        });
    });
}

// Sidebar navigation
function setupSidebar() {
    const sidebarBtns = document.querySelectorAll('.sidebar-btn');
    sidebarBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            sidebarBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });
}

// Pagination functionality
function setupPagination() {
    const pageSizeSelect = document.querySelector('.page-size-select');
    const pageSelect = document.querySelector('.page-select');
    const prevBtn = document.querySelectorAll('.pagination-btn')[0];
    const nextBtn = document.querySelectorAll('.pagination-btn')[1];

    pageSizeSelect.addEventListener('change', (e) => {
        console.log('Page size changed to:', e.target.value);
        // In a real application, this would trigger a data refresh
    });

    pageSelect.addEventListener('change', (e) => {
        console.log('Page changed to:', e.target.value);
        // In a real application, this would trigger a data refresh
    });

    prevBtn.addEventListener('click', () => {
        const currentPage = parseInt(pageSelect.value);
        if (currentPage > 1) {
            pageSelect.value = currentPage - 1;
            console.log('Previous page:', pageSelect.value);
        }
    });

    nextBtn.addEventListener('click', () => {
        const currentPage = parseInt(pageSelect.value);
        const maxPage = pageSelect.options.length;
        if (currentPage < maxPage) {
            pageSelect.value = currentPage + 1;
            console.log('Next page:', pageSelect.value);
        }
    });
}

// Open navigation button
function setupOpenNavigation() {
    const openNavBtn = document.querySelector('.open-nav-btn');
    openNavBtn.addEventListener('click', () => {
        alert('Navigation panel would open here');
    });
}

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    populateTable();
    setupSearch();
    setupTabs();
    setupSidebar();
    setupPagination();
    setupOpenNavigation();
});

// Made with Bob
