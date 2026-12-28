import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { getAdminMovementsList, searchMovements, setFeaturedMovement, type IGetMovementsListPayload } from "../../api/movements/repository";
import type { Movement } from "../../types/MovementTypes";
import "./AdminViewMovements.css";

import { MovementTableHeader } from "./components";
import { MovementStatus } from "./components";

import { EN } from "../../i18n/resources";
import useDebounce from "../../hooks/useDebounce";
import { ArrowLeft, Plus, Search, Star, Pencil, Trash } from "lucide-react";

// handle if someone pressed button twice ( throttle request ) ( disable button press while request is in progress)
// -- create sleep function ( it will help throttle )
// add loading state

const useGetMovementsList = (payload?: IGetMovementsListPayload) => {
  const [movements, setMovements] = useState<Movement[]>([])
  const [error, setError] = useState<string | null>(null);
  const [responseData, setResponseData] = useState<{
    currentPage: number,
    prevPageUrl: string | null,
    nextPageUrl: string | null,
    totalPages: number,
    total: number
    pageSize: number
  }>({
    currentPage: 0,
    prevPageUrl: "",
    nextPageUrl: "",
    totalPages: 0,
    total: 0,
    pageSize: 0
  })

  useEffect(() => {
    const movementsResponse = async () => {

      try {
        const movementsRes = await getAdminMovementsList(payload);
        setMovements(movementsRes.data)
        setResponseData({
          currentPage: movementsRes.currentPage,
          prevPageUrl: movementsRes.prevPageUrl,
          nextPageUrl: movementsRes.nextPageUrl,
          totalPages: movementsRes.totalPages,
          total: movementsRes.total,
          pageSize: movementsRes.pageSize
        });
      } catch (error) {
        console.error("Failed to fetch admin movements:", error);
        setError("Unable to load movements. Please try again.");
      }
    };
    movementsResponse();
  }, []);

  return { movements, setMovements, responseData, setResponseData, error };
}

// const useLoadingState = () => {


// }

export default function AdminViewMovements() {
  // state
  const [featureSetLoading, setFeatureSetLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [orderBy, setOrderBy] = useState<string>("createdAt");
  const [executionFilter, setExecutionFilter] = useState<string>("")
  // for filtering: const [searchKey, setSearchKey] = useState<string>("movementName")
  const searchKey = "movementName";
  const debouncedSearchTerm = useDebounce(searchTerm)

  // hooks
  const navigate = useNavigate();
  const { movements, setMovements, responseData, setResponseData, error } = useGetMovementsList();

  useEffect(() => {
    console.log("searchTerm =", debouncedSearchTerm);
    // TODO: hook up search endpoint ->
    /**
     * 3. setMovements to results
     * 4. add reset button to go back to all movements
    */
    // * 1. create api call in repository [X]

    // * 2. import into this file and use api call when person is done typing [ ]
    const searchMovementsCall = async () => {
      console.log(searchTerm, searchKey)
      const hits = await searchMovements(searchKey, searchTerm)
      console.log(hits)
      setMovements(hits.data)
      setResponseData({
        currentPage: hits.currentPage,
        prevPageUrl: hits.prevPageUrl,
        nextPageUrl: hits.nextPageUrl,
        totalPages: hits.totalPages,
        total: hits.total,
        pageSize: hits.pageSize
      })
    }
    searchMovementsCall();
  }, [debouncedSearchTerm])

  const TABLE_HEADERS = [
    {
      header: "Movement",
      keyName: "movementName"
    },
    {
      header: "Execution",
      keyName: "movementExecution"
    },
    {
      header: "Status",
      keyName: "movementStatus"
    },
    {
      header: "Featured",
      keyName: "isFeatured"
    }
    // "Actions"
  ]

  // handlers
  // handles the users's action
  const handleSetFeatured = async (id: string) => {

    setFeatureSetLoading(true)

    try {
      await setFeaturedMovement(id);
      setMovements((prevMovements) =>
        prevMovements.map((movement) => ({
          ...movement,
          isFeatured: movement._id === id
        }))
      );
    } catch (error) {
      console.error("Failed to set featured movement:", error);
    } finally {
      setFeatureSetLoading(false)
    }
  };

  // if (!movements.length) {
  //   return (<div>loading</div>)
  // }

  return (
    <main className="admin-movements">

      {/* HEADER */}
      <div className="admin-movements__header">
        <div>
          <p className="admin-movements__eyebrow">
            {EN.ADMIN}
          </p>

          <h1 className="admin-movements__title">
            {EN.AdminViewMovements.header}
          </h1>

          <p className="admin-movements__intro">
            Review and manage your climbing movement database.
          </p>
        </div>

        <button
          type="button"
          className="admin-movements__back"
          onClick={() => navigate(-1)}
        >
          <ArrowLeft size={16} />
          Back
        </button>
      </div>

      {/* TOOLBAR */}
      <div className="admin-movements__toolbar">
        <div className="admin-movements__search">
          {/* Dropdown Menu
          <select
            className="admin-movements__search-select"
            onChange={e => {
              setSearchKey(e.target.value)
            }}>
            <option value="filters">Filters</option>
            <option value="movementName">Movement Name</option>
            <option value="other">Other</option>
          </select> */}
          <Search
            className="admin-movements__search-icon"
            size={18}
            aria-hidden="true"
          />
          <input
            type="search"
            className="admin-movements__search-input"
            placeholder="Search by movement name..."
            value={searchTerm}
            onChange={e => {
              setSearchTerm(e.target.value)
            }}
          />
        </div>

        <Link
          to="/admin/movements/new"
          className="admin-movements__create"
        >
          <Plus size={18} aria-hidden="true" />
          New Movement
        </Link>
      </div>

      {
        error && (
          <p role="alert" className="admin-movements__error">
            {error}
          </p>
        )
      }

      {/* TABLE */}
      <div className="admin-movements__table-container">
        {
          movements?.length > 0 && movements[0] != null && (
            <table
              style={{
                width: '100%',
                borderCollapse: 'collapse',
                textAlign: 'left'
              }}
            >
              <thead>
                <tr>
                  <th>#</th>
                  {TABLE_HEADERS.map((tableHeader, idx) =>
                    <MovementTableHeader
                      key={`movement-table-header-${idx}`}
                      headerText={tableHeader.header}
                      onClick={tableHeader.header !== "Execution" ? async () => {
                        console.log(`${tableHeader} clicked`)

                        setOrderBy(tableHeader.keyName);

                        const movementsList = await getAdminMovementsList({
                          orderBy: tableHeader.keyName,
                          ...(executionFilter ? {
                            queryBy: {
                              movementExecution: executionFilter
                            }
                          } : {}),
                        });

                        setMovements(movementsList.data)
                        setResponseData({
                          currentPage: movementsList.currentPage,
                          prevPageUrl: movementsList.prevPageUrl,
                          nextPageUrl: movementsList.nextPageUrl,
                          totalPages: movementsList.totalPages,
                          total: movementsList.total,
                          pageSize: movementsList.pageSize
                        })

                      } : undefined}
                      onChange={tableHeader.header !== "Execution" ? undefined : async (e) => {
                        setExecutionFilter(e.target.value !== "Execution" ? e.target.value : "");
                        const q = e.target.value !== "Execution" ? {
                          queryBy: {
                            movementExecution: e.target.value
                          }
                        } : {}

                        const movementsList = await getAdminMovementsList({
                          ...q, orderBy
                        });
                        setMovements(movementsList.data)
                        setResponseData({
                          currentPage: movementsList.currentPage,
                          prevPageUrl: movementsList.prevPageUrl,
                          nextPageUrl: movementsList.nextPageUrl,
                          totalPages: movementsList.totalPages,
                          total: movementsList.total,
                          pageSize: movementsList.pageSize
                        })

                      }}
                    />
                  )}
                  {/* <th>Status</th>
              <th>Featured</th> */}
                  <th>Actions</th>
                  {/* <MovementTableHeader
                headerText="Movement"
                onClick={() => {
                  console.log("MOVEMENT CLICKED")
                }}
              />
              
              <MovementTableHeader
                headerText="Execution"
                onClick={() => {
                  console.log("EXECUTION CLICKED")
                }}
              />
              <MovementTableHeader
                headerText="Status"
                onClick={() => {
                  console.log("STATUS CLICKED")
                }} />
              <MovementTableHeader
                headerText="Featured"
                onClick={() => {
                  console.log("FEATURED CLICKED")
                }} />
              <MovementTableHeader
                headerText="Actions"
                onClick={() => {
                  console.log("ACTIONS CLICKED")
                }} /> */}
                </tr>
              </thead>

              <tbody>
                {movements
                  // .filter(movement => movement.movementName.includes(searchTerm))
                  .map((movement, index) => (
                    <tr key={movement._id}>
                      <td>{(responseData.currentPage - 1) * responseData.pageSize + index + 1}</td>
                      <td className="admin-movements__movement-name">
                        <Link
                          to={`/movements/${movement._id}`}
                          className="admin-movements__movement-link"
                        >
                          {movement.movementName}
                        </Link>
                      </td>
                      <td className="admin-movements__execution">{movement.movementExecution}</td>
                      <td>
                        <MovementStatus status={movement.movementStatus} />
                      </td>
                      <td>
                        <button
                          type="button"
                          className="admin-movements__featured-button"
                          onClick={() => handleSetFeatured(movement._id)}
                          disabled={featureSetLoading || movement.isFeatured}
                          aria-label={
                            movement.isFeatured
                              ? `${movement.movementName} is currently featured`
                              : `Set ${movement.movementName} as featured`
                          }
                        >
                          <Star
                            size={20}
                            fill={movement.isFeatured ? "currentColor" : "none"}
                            aria-hidden="true"
                          />
                        </button>
                      </td>

                      <td>
                        {/* TODO: add buttons to update or delete movement ( row ) */}
                        <Link
                          to={`/admin/movements/${movement._id}/edit`}
                          className="admin-movements__edit-link"
                          aria-label={`Edit ${movement.movementName}`}
                        >
                          <Pencil size={18} aria-hidden="true" />
                        </Link>
                      </td>
                      <td>
                        <button
                          type="button"
                          className="admin-movements__delete-button"
                        // onClick={() =>
                        >
                          <Trash
                            size={20}
                          />
                        </button>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          )
        }
      </div>

      <pre>
        {JSON.stringify(responseData, null, 2)}
      </pre>
      <div style={{
        display: "flex",
        justifyContent: "space-around",
        alignItems: "center",
        maxWidth: 400,
        margin: "auto"
      }}>
        <span>
          <button
            disabled={!responseData.prevPageUrl}
            onClick={async () => {
              const movementsList = await getAdminMovementsList({
                currentPage: responseData.currentPage - 1,
                orderBy,
                ...(executionFilter ? {
                  queryBy: {
                    movementExecution: executionFilter
                  }
                } : {}),
              });

              setMovements(movementsList.data)
              setResponseData({
                currentPage: movementsList.currentPage,
                prevPageUrl: movementsList.prevPageUrl,
                nextPageUrl: movementsList.nextPageUrl,
                totalPages: movementsList.totalPages,
                total: movementsList.total,
                pageSize: movementsList.pageSize
              })

            }}>
            {"<"}
          </button>
        </span>
        {[...Array(responseData.totalPages).keys()].map((page, idx) => {
          return (
            <span key={`movements-page-${idx}`}>
              <button onClick={async () => {
                const movementsList = await getAdminMovementsList({
                  currentPage: page + 1,
                  orderBy,
                  ...(executionFilter ? {
                    queryBy: {
                      movementExecution: executionFilter
                    }
                  } : {}),
                });
                setMovements(movementsList.data);
                setResponseData({
                  currentPage: movementsList.currentPage,
                  prevPageUrl: movementsList.prevPageUrl,
                  nextPageUrl: movementsList.nextPageUrl,
                  totalPages: movementsList.totalPages,
                  total: movementsList.total,
                  pageSize: movementsList.pageSize,
                });
              }}
              >
                {page + 1}
              </button>
            </span>
          )
        })}
        <span>
          <button
            disabled={!responseData.nextPageUrl}
            onClick={async () => {
              const movementsList = await getAdminMovementsList({
                currentPage: responseData.currentPage + 1,
                orderBy,
                ...(executionFilter ? {
                  queryBy: {
                    movementExecution: executionFilter
                  }
                } : {}),
              });

              setMovements(movementsList.data)
              setResponseData({
                currentPage: movementsList.currentPage,
                prevPageUrl: movementsList.prevPageUrl,
                nextPageUrl: movementsList.nextPageUrl,
                totalPages: movementsList.totalPages,
                total: movementsList.total,
                pageSize: movementsList.pageSize
              });
            }}
          >{">"}</button>
        </span>
      </div>
    </main >
  )
}

