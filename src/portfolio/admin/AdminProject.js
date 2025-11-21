import { Button, Grid, TextField, Avatar } from "@mui/material"



import { useState } from "react"
import Swal from "sweetalert2"
import { userStyle } from "./Admincss";
import { postData,getData } from "../../services/FetchNodeAdminServices";



export default function AdminProject() {
  const classes = userStyle()
  const [projectName, setProjectName] = useState('')
  const [projectDescription, setProjectDescription] = useState('')
  const [projectid,setProjectid]=useState("")
  const [url, setURL] = useState('')
  
 
  
 const [error, setError] = useState({})

  const handleError = (label, errorMessage) => {
        setError((prev) => ({ ...prev, [label]: errorMessage }))
    }

  const validateData = () => {
    let err = false
    if (projectName.length === 0) {
      handleError('projectName', 'Please enter project name')
      err = true
    }
    if (projectDescription.length === 0) {
      handleError('projectDescription', 'Please enter description')
      err = true
    }

    
    return err
  }

  
  const resetValue = () => {
    setProjectName('')
    setProjectDescription('')
    setURL('')
    
  }

  const handleSubmit = async () => {
    var err = validateData()
    if (!err) {
      
var formData= new FormData()
formData.append('projectId', projectid)
formData.append('projectname', projectName)
formData.append('projectdescription', projectDescription)
formData.append('url', url)
formData.append('createdat', new Date())
formData.append('updatedat', new Date())


      var response = await postData('project/add_project', formData)

      if (response.status) {
        Swal.fire({
          icon: "success",
          title: response.message,
          showConfirmButton: false,
          timer: 3000
        })
        resetValue()
      } else {
        Swal.fire({
          icon: "error",
          title: response.message,
          showConfirmButton: false,
          timer: 3000
        })
      }
      
    }
  }

  const handleReset = () => {
    resetValue()
  }

  return (
    <div className={classes.root}>
      <div className={classes.box}>
        
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <div className={classes.mainHeadingstyle}>
              <div className={classes.headingStyle}>Add New Project</div>
            </div>
          </Grid>

          <Grid item xs={12}>
            <TextField
              onFocus={() => handleError('projectName', "")}
              error={error.projectName}
              helperText={error.projectName}
              onChange={(e) => setProjectName(e.target.value)}
              label="Project Name"
              fullWidth
              value={projectName}
            />
          </Grid>

          <Grid item xs={12}>
            <TextField
              onFocus={() => handleError('projectDescription',"")}
              error={error.projectDescription}
              helperText={error.projectDescription}
              onChange={(e) => setProjectDescription(e.target.value)}
              label="Description"
              fullWidth
              multiline
              rows={4}
              value={projectDescription}
            />
          </Grid>

          <Grid item xs={12}>
            <TextField
              onFocus={() => handleError('url',"")}
              error={error.url}
              helperText={error.url}
              onChange={(e) => setURL(e.target.value)}
              label="Project Link"
              fullWidth
              value={url}
            />
          </Grid>

         
         

          <Grid item xs={6} className={classes.center}>
            <Button
                   
              
              variant="contained"
              onClick={handleSubmit}
            >
              Submit
            </Button>
          </Grid>

          <Grid item xs={6} className={classes.center}>
            <Button onClick={handleReset} variant="contained">Reset</Button>
          </Grid>
        </Grid>
      </div>
    </div>
  )
}
