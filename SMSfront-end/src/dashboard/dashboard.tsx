import "./dashboard.css";
import Layout from "../components/layout";

function Dashboard() {
    return (
        <Layout>
            <h2>Dashboard</h2>
            <hr />
            <div className="row">
                <div className="col-md-3">
                    <div className="card text-bg-primary">
                        <div className="card-body">
                            <h5>Total Students</h5>
                            <h2>250</h2>
                        </div>
                    </div>
                </div>

                <div className="col-md-3">
                    <div className="card text-bg-success">
                        <div className="card-body">
                            <h5>Teachers</h5>
                            <h2>35</h2>
                        </div>
                    </div>
                </div>

                <div className="col-md-3">
                    <div className="card text-bg-warning">
                        <div className="card-body">
                            <h5>Classes</h5>
                            <h2>18</h2>
                        </div>
                    </div>
                </div>

                <div className="col-md-3">
                    <div className="card text-bg-danger">
                        <div className="card-body">
                            <h5>Fees Pending</h5>
                            <h2>20</h2>
                        </div>
                    </div>
                </div>

            </div>
        </Layout>
    );
}

export default Dashboard;