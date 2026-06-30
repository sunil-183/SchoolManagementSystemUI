import "./dashboard.css";

function Dashboard() {
    return (
        <>
            <h2>Dashboard</h2>
            <hr />

            <div className="row">
                <div className="col-md-4">
                    <div className="card shadow">
                        <div className="card-body">
                            <h5>Total Users</h5>
                            <h1>250</h1>
                        </div>
                    </div>
                </div>

                 <div className="col-md-4">
                    <div className="card shadow">
                        <div className="card-body">
                            <h5>Total Students</h5>
                            <h1>450</h1>
                        </div>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="card shadow">
                        <div className="card-body">
                            <h5>Reports</h5>
                            <h1>10</h1>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Dashboard;